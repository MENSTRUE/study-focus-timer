import io
import sys
from pathlib import Path

import pytest
from fastapi.testclient import TestClient
from PIL import Image

BACKEND_DIR = Path(__file__).resolve().parents[1]
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from app.main import app  # noqa: E402

client = TestClient(app)


def _dummy_jpg_bytes(w: int = 224, h: int = 224) -> bytes:
    buf = io.BytesIO()
    Image.new("RGB", (w, h), color=(140, 150, 165)).save(buf, format="JPEG")
    return buf.getvalue()


def test_health_endpoint():
    res = client.get("/api/health")
    assert res.status_code == 200
    body = res.json()
    assert body["status"] == "ok"
    assert body["frames_stored"] is False


def test_metrics_endpoint():
    res = client.get("/api/metrics")
    assert res.status_code == 200
    assert "validation_models" in res.json()


def test_analyze_rejects_invalid_image():
    res = client.post("/api/analyze", files={"file": ("bad.jpg", b"not-an-image", "image/jpeg")})
    assert res.status_code == 400


def test_analyze_onnx_and_csv_export():
    model_file = BACKEND_DIR.parent / "models" / "study_focus_timer.onnx"
    if not model_file.exists():
        pytest.skip("ONNX model artifact not present yet")

    res = client.post(
        "/api/analyze",
        files={"file": ("frame.jpg", _dummy_jpg_bytes(), "image/jpeg")},
        data={"source": "pytest"},
    )
    assert res.status_code == 200
    body = res.json()
    assert body["predicted_state"] in {"disengaged", "highly_engaged", "moderately_engaged"}
    assert 0 <= body["focus_score"] <= 100
    assert body["frames_stored"] is False

    csv_res = client.get("/api/session/csv")
    assert csv_res.status_code == 200
    assert "pytest" in csv_res.text
