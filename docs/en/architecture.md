# System Architecture

- **Backend (`backend/app/`):** Modular FastAPI service with `OnnxFocusClassifier` (`CPUExecutionProvider`), OpenCV presence gate, in-memory session log (`CSV` export), and `/api/health`, `/api/metrics`, `/api/analyze`, and `/api/session/*` routes.
- **Frontend (`frontend/src/`):** React + TypeScript 3-column workbench (`ControlRail`, `FocusViewport`, `TelemetryRail`).
