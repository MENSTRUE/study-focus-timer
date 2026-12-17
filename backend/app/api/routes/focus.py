import io
from fastapi import APIRouter, File, Form, HTTPException, UploadFile
from fastapi.responses import StreamingResponse
from PIL import Image

from app.core.config import MODEL_PATH
from app.inference.onnx_classifier import classifier
from app.schemas.focus import AnalyzeResponse, HealthResponse
from app.services.focus_service import focus_service

router = APIRouter(prefix="/api", tags=["focus"])


@router.get("/health", response_model=HealthResponse)
def health_check() -> HealthResponse:
    return HealthResponse(
        status="ok",
        model_loaded=classifier.is_loaded(),
        model_path=str(MODEL_PATH.name),
        architecture="ResNet18 (ONNX Opset 17)",
        classes=classifier.classes,
        frames_stored=False,
    )


@router.get("/metrics")
def get_metrics():
    return focus_service.get_benchmark_reports()


@router.get("/session/logs")
def get_session_logs():
    return dict(logs=focus_service.get_logs())


@router.delete("/session/logs")
def clear_session_logs():
    focus_service.clear()
    return dict(cleared=True)


@router.get("/session/csv")
def export_session_csv():
    csv_text = focus_service.export_csv()
    return StreamingResponse(
        io.StringIO(csv_text),
        media_type="text/csv",
        headers={"Content-Disposition": "attachment; filename=study_focus_session.csv"},
    )


@router.post("/analyze", response_model=AnalyzeResponse)
async def analyze_frame(
    file: UploadFile = File(...),
    source: str = Form("upload"),
) -> AnalyzeResponse:
    raw_bytes = await file.read()
    if not raw_bytes:
        raise HTTPException(status_code=400, detail="Empty frame uploaded.")

    try:
        pil_im = Image.open(io.BytesIO(raw_bytes)).convert("RGB")
    except Exception as exc:
        raise HTTPException(status_code=400, detail=f"Invalid image format: {exc}")

    try:
        pred = classifier.predict(pil_im)
    except FileNotFoundError as exc:
        raise HTTPException(status_code=503, detail=str(exc))

    entry = focus_service.record(
        source=source,
        predicted_state=pred["predicted_state"],
        confidence=pred["confidence"],
        focus_score=pred["focus_score"],
        latency_ms=pred["latency"]["total_ms"],
    )
    return AnalyzeResponse(
        id=entry["id"],
        timestamp=entry["timestamp"],
        source=source,
        predicted_state=pred["predicted_state"],
        confidence=pred["confidence"],
        focus_score=pred["focus_score"],
        probabilities=pred["probabilities"],
        recommendation=pred["recommendation"],
        frames_stored=False,
        latency=pred["latency"],
        session_logs=focus_service.get_logs(),
    )
