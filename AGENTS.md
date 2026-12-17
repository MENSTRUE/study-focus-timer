# AGENTS.md — Operational Rules for Coding Agents (Day 63: Study Focus Timer)

## 1. Source of Truth
- **Experiment & Metrics:** `reports/test_metrics.json`, `reports/validation_comparison.csv`, `reports/test_per_class_metrics.csv`, `reports/dataset_audit.json`, `reports/leakage_audit.json`, `reports/onnx_validation.json`.
- **Model Artifacts:** `models/study_focus_timer.onnx` (champion `resnet18`), `models/resnet18.pt`, `models/mobilenet_v3_small.pt`, `models/model_metadata.json`.
- **Training Pipeline:** `notebooks/day63_study_focus_timer.ipynb`.

## 2. Fixed Repository Structure
Do NOT rename, remove, or flatten top-level directories (`notebooks/`, `models/`, `reports/`, `assets/`, `backend/`, `frontend/`, `docs/`, `scripts/`). Never create a `datasets/` folder inside the repo.

## 3. Privacy & Scientific Integrity Guardrails
- **Local-Only / Zero Retention:** Never write webcam snapshots or uploaded study frames to disk or send them to external servers.
- **Honest Claim Boundaries:** This model classifies static study frames (`student_engagement_frames`) into `disengaged`, `highly_engaged`, and `moderately_engaged`. It is NOT a medical/psychological diagnostic tool (e.g., ADHD) or employee surveillance system.
- **Verification:** Run `pytest backend/tests -v` and `python scripts/verify_repo.py` after any backend or artifact change.
