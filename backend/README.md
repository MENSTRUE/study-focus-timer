# Backend — FastAPI & ONNX Runtime CPU Service

Modular FastAPI backend serving `models/study_focus_timer.onnx` (`resnet18`) alongside an OpenCV `CascadeClassifier` presence gate (`opencv-python-headless>=4.10.0,<5.0`), confidence threshold (`uncertain`), temporal smoothing, and anonymous session CSV export.

## Endpoints
- `GET /api/health`, `GET /api/metrics`
- `POST /api/analyze`
- `GET /api/session/logs`, `DELETE /api/session/logs`, `GET /api/session/csv`
