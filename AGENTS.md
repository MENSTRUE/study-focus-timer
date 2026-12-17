# AGENTS.md — Operational Rules for Coding Agents (Day 63: Study Focus Timer)

## 1. Project Context & Objectives
**Study Focus Timer Studio** (Day 63 of *100 Days of Projects*) classifies static visual engagement states (`disengaged`, `highly_engaged`, `moderately_engaged`) locally on CPU using `ResNet18` exported to ONNX (`opset=17`), paired with an OpenCV *presence gate*, *confidence threshold*, *temporal smoothing*, and FastAPI + React Pomodoro workbench.

## 2. Source-of-Truth Priority
1. `reports/test_metrics.json`, `reports/validation_comparison.csv`, `reports/test_per_class_metrics.csv`, `reports/dataset_audit.json`, `reports/auxiliary_sources_audit.json`, `reports/leakage_audit.json`, `reports/onnx_validation.json`, and `reports/artifact_manifest.json`.
2. `models/study_focus_timer.onnx`, `models/resnet18.pt`, `models/mobilenet_v3_small.pt`, and `models/model_metadata.json`.
3. `notebooks/day63_study_focus_timer.ipynb`.
4. `backend/` and `frontend/` source code.

## 3. Filesystem Invariants
- Keep top-level directories unchanged (`notebooks/`, `models/`, `reports/`, `assets/`, `backend/`, `frontend/`, `docs/`, `scripts/`).
- Never create a `datasets/` folder inside the repository.
- Maintain parity between `docs/id/` and `docs/en/`.

## 4. Scientific Integrity, Privacy & Testing
- **Zero Video Retention:** Never write uploaded or webcam frames to disk.
- **Honest Claims:** State explicitly that metrics (`Macro-F1 = 1.0000`) are measured on `student_engagement_frames` (`n = 169`) without subject-disjoint grouping, and are not clinical/surveillance claims.
- **Verification:** Run `python scripts/verify_repo.py` and `pytest backend/tests -v` after backend or model changes.
