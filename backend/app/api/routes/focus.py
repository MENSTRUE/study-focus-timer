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
        architecture="ResNet18 (ONNX Opset 17) + Presence Gate",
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
    presence_gate: bool = Form(True),
    presence_sensitivity: float = Form(0.5),
    confidence_threshold: float = Form(0.45),
    smoothing_window: int = Form(1),
) -> AnalyzeResponse:
    if not (0.1 <= presence_sensitivity <= 1.0):
        raise HTTPException(status_code=422, detail="presence_sensitivity must be between 0.1 and 1.0")
    if not (0.2 <= confidence_threshold <= 0.95):
        raise HTTPException(status_code=422, detail="confidence_threshold must be between 0.2 and 0.95")
    if not (1 <= smoothing_window <= 10):
        raise HTTPException(status_code=422, detail="smoothing_window must be between 1 and 10")

    raw_bytes = await file.read()
    if not raw_bytes:
        raise HTTPException(status_code=400, detail="Empty frame uploaded.")

    try:
        pil_im = Image.open(io.BytesIO(raw_bytes)).convert("RGB")
    except Exception as exc:
        raise HTTPException(status_code=400, detail=f"Invalid image format: {exc}")

    try:
        pred = classifier.predict(
            pil_im,
            presence_gate=presence_gate,
            presence_sensitivity=presence_sensitivity,
            confidence_threshold=confidence_threshold,
        )
    except FileNotFoundError as exc:
        raise HTTPException(status_code=503, detail=str(exc))

    entry = focus_service.record(
        source=source,
        predicted_state=pred["predicted_state"],
        confidence=pred["confidence"],
        raw_focus_score=pred["focus_score"],
        person_detected=pred["person_detected"],
        latency_ms=pred["latency"]["total_ms"],
        smoothing_window=smoothing_window,
    )
    return AnalyzeResponse(
        id=entry["id"],
        timestamp=entry["timestamp"],
        source=source,
        predicted_state=pred["predicted_state"],
        confidence=pred["confidence"],
        focus_score=entry["focus_score"],
        raw_focus_score=pred["focus_score"],
        person_detected=pred["person_detected"],
        presence_gate_enabled=presence_gate,
        probabilities=pred["probabilities"],
        recommendation=pred["recommendation"],
        frames_stored=False,
        latency=pred["latency"],
        session_logs=focus_service.get_logs(),
    )
