# Arsitektur Sistem

- **Backend (`backend/app/`):** FastAPI modular dengan `OnnxFocusClassifier` (`CPUExecutionProvider`), *presence gate* OpenCV, *session service* berbasis RAM (`CSV` export), dan endpoint `/api/health`, `/api/metrics`, `/api/analyze`, serta `/api/session/*`.
- **Frontend (`frontend/src/`):** React + TypeScript *3-column workbench* (`ControlRail`, `FocusViewport`, `TelemetryRail`).
