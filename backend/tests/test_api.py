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


def test_presence_gate_returns_away_on_blank_frame():
    res = client.post(
        "/api/analyze",
        files={"file": ("empty_chair.jpg", _dummy_jpg_bytes(), "image/jpeg")},
        data={"source": "pytest", "presence_gate": "true"},
    )
    assert res.status_code == 200
    body = res.json()
    assert body["predicted_state"] == "away"
    assert body["person_detected"] is False
    assert body["focus_score"] == 0


def test_analyze_onnx_bypass_presence_gate_and_csv():
    model_file = BACKEND_DIR.parent / "models" / "study_focus_timer.onnx"
    if not model_file.exists():
        pytest.skip("ONNX model artifact not present yet")

    res = client.post(
        "/api/analyze",
        files={"file": ("frame.jpg", _dummy_jpg_bytes(), "image/jpeg")},
        data={
            "source": "pytest_onnx",
            "presence_gate": "false",
            "confidence_threshold": "0.30",
            "smoothing_window": "3",
        },
    )
    assert res.status_code == 200
    body = res.json()
    assert body["predicted_state"] in {"disengaged", "highly_engaged", "moderately_engaged", "uncertain"}
    assert 0 <= body["focus_score"] <= 100

    csv_res = client.get("/api/session/csv")
    assert csv_res.status_code == 200
    assert "pytest_onnx" in csv_res.text
