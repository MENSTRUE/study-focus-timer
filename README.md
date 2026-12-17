# Day 63 — Study Focus Timer: Visual Focus & Engagement State Classifier

## 1. Project Overview
**Study Focus Timer Studio** is a privacy-first computer vision and full-stack Pomodoro study application that classifies visual engagement states (`highly_engaged`, `moderately_engaged`, `disengaged`) locally on CPU using a PyTorch-trained **ResNet18** exported to **ONNX (`opset=17`)**, served via **FastAPI** and an interactive **React + TypeScript** workbench.

## 2. Problem Statement
Standard Pomodoro timers count down blindly without knowing whether the learner is actively engaged or distracted. Study Focus Timer provides local, real-time engagement feedback and focus-timeline telemetry without storing webcam video or personal identity data.

## 3. Objectives and Scope
- Audit 3 dataset sources (`student_engagement_frames`, `student_engagement_multimodal`, `webcam_presence_headpose`), deduplicate (`MD5`), and split cleanly (`70/15/15`).
- Benchmark `baseline_majority`, `classical_hist_logreg`, `mobilenet_v3_small`, and `resnet18` on **Validation Macro-F1**.
- Export the champion to CPU-ready ONNX (`models/study_focus_timer.onnx`) and build a local Pomodoro Focus Studio with webcam/frame analysis, probability bars, focus timeline, and CSV session export.

## 4. Before–Now–Next
- **Before:** Majority baseline scored `Val Macro-F1 = 0.1703`; classical color/edge histogram + Logistic Regression reached `0.9829`.
- **Now:** Champion `resnet18` achieves **Val Macro-F1 = `1.0000`** and **Held-Out Test Macro-F1 = `1.0000`** (`95% CI: 1.0000–1.0000`, `n = 169`), exported to `models/study_focus_timer.onnx` (`diff = 1.91e-06`, `16.7 ms` CPU), integrated into **Study Focus Timer Studio**.
- **Next:** Evaluate cross-subject generalization on unseen real-world webcam environments and add temporal smoothing across consecutive frames.

## 5. Dataset Sources and Provenance
- **Kaggle Package:** `/kaggle/input/datasets/loliwibu/day-63-dataset/day63_study_focus_timer`
  - Primary supervised source: `student_engagement_frames` (`1,124` labeled images, 3 classes).
  - Auxiliary audited sources: `student_engagement_multimodal` (`2,120` images, `2` tabular/json) and `webcam_presence_headpose` (`11,379` images, `3` tabular/json), logged in `reports/auxiliary_sources_audit.json`.

## 6. Dataset Audit
- **Primary Pool:** `1,124` clean unique RGB images (`0` corrupt/small, `0` exact MD5 duplicates).
- **Class Distribution:** `moderately_engaged` (`389`), `disengaged` (`387`), `highly_engaged` (`348`).

## 7. Label / Class Definitions
- `0: disengaged` — Learner looking away, drowsy, or not attending to study material.
- `1: highly_engaged` — Strong visual attention and upright study posture.
- `2: moderately_engaged` — Partial or neutral attention state.

## 8. Data Split
Stratified split (`seed = 42`, `reports/split_summary.csv`):
- **Train:** `786` (`disengaged: 271`, `highly_engaged: 244`, `moderately_engaged: 271`)
- **Validation:** `169` (`disengaged: 58`, `highly_engaged: 52`, `moderately_engaged: 59`)
- **Test (Held-Out):** `169` (`disengaged: 58`, `highly_engaged: 52`, `moderately_engaged: 59`)

## 9. Leakage Prevention and Limitations
- **Prevention:** Exact MD5 deduplication prior to split; disjoint `train`/`val`/`test` indices verified in `reports/leakage_audit.json`.
- **Limitations:** Perfect `1.0000` test F1 on `student_engagement_frames` indicates high visual similarity between frames from the same recording sessions; cross-subject real-world webcam generalization will naturally be lower than in-dataset test metrics.

## 10. Methodology and Model Architecture
- **Preprocessing:** Resize `224x224` RGB, scale `[0, 1]`, ImageNet normalization (`mean=[0.485, 0.456, 0.406]`, `std=[0.229, 0.224, 0.225]`).
- **Champion:** Pretrained `ResNet18` fine-tuned for 10 epochs (`AdamW`, `lr=3e-4`, `CosineAnnealingLR`, class-weighted CrossEntropyLoss).

## 11. Experiment Design
Fixed `seed = 42`, `batch_size = 32`, `epochs = 10`, `patience = 4` on Kaggle `Tesla T4` GPU.

## 12. Champion Selection Logic
| Model | Neural | Val Macro-F1 | Val Balanced Acc | Val Accuracy |
|---|---:|---:|---:|---:|
| `baseline_majority` | No | 0.1703 | 0.3333 | 0.3432 |
| `classical_hist_logreg` | No | 0.9829 | 0.9831 | 0.9822 |
| `mobilenet_v3_small` | Yes | 0.9883 | 0.9886 | 0.9882 |
| **`resnet18` (Champion)** | **Yes** | **1.0000** | **1.0000** | **1.0000** |

## 13. Held-Out Metrics
Evaluated once on `test` (`n = 169`):
- **Test Macro-F1:** **`1.0000`** (`95% Bootstrap CI: 1.0000–1.0000`)
- **Test Balanced Accuracy:** **`1.0000`** · **Test Accuracy:** **`1.0000`**
- **Per-Class F1:** `disengaged = 1.0000` (`58`), `highly_engaged = 1.0000` (`52`), `moderately_engaged = 1.0000` (`59`).

## 14. Results Interpretation
Both `resnet18` (`1.0000`) and `mobilenet_v3_small` (`0.9883`) cleanly separate the 3 engagement classes in `student_engagement_frames`, with `resnet18` running at `16.7 ms` median latency on CPU via ONNX Runtime.

## 15. Known Limitations
- Static frame classification does not capture temporal blinking or brief glances away.
- High in-dataset accuracy does not guarantee identical performance across unseen lighting, backgrounds, or camera angles.

## 16. Claim Boundaries
- **Implemented & Verified:** Static 3-class engagement classification on `student_engagement_frames`, ONNX CPU export (`diff = 1.91e-06`, `16.7 ms`), FastAPI inference service, and React Pomodoro Focus Studio.
- **Not Claimed:** Clinical/psychological diagnosis, face recognition, or mandatory workplace surveillance.

## 17. Repository Structure
Standard 100 Days of Projects layout (`notebooks/`, `models/`, `reports/`, `assets/`, `backend/`, `frontend/`, `docs/`, `scripts/`), without `datasets/`.

## 18. Requirements and Setup
```powershell
pip install -r backendequirements.txt
Set-Location frontend && npm install && Set-Location ..
```

## 19. How to Run
```powershell
# 1. Build frontend
Set-Location frontend && npm run build && Set-Location ..

# 2. Run FastAPI + ONNX CPU
$env:PYTHONPATH = "$PWDackend"
uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

## 20. Reproducibility
Locked with `seed = 42` in `notebooks/day63_study_focus_timer.ipynb` and SHA-256 manifest in `reports/artifact_manifest.json`.

## 21. Testing and Validation
```powershell
python scriptserify_repo.py
pytest backend	ests -v
```

## 22. Deployment Guidance
Single-process CPU deployment via FastAPI serving `frontend/dist/` and `/api/*`.

## 23. Security and Privacy
All frames are decoded in RAM (`io.BytesIO`), classified locally on CPU, and immediately discarded. Zero images or biometric IDs are stored on disk.

## 24. Troubleshooting
- **`ModuleNotFoundError: No module named 'app'`:** Set `$env:PYTHONPATH = "$PWDackend"` before running Uvicorn.
- **Webcam permission denied:** Use `http://localhost:8000` or `http://127.0.0.1:8000` (secure contexts) or upload a study frame manually.

## 25. FAQ
- **Does the timer record video?** No. When auto-check is enabled, it captures a single temporary frame at your chosen interval, classifies it in RAM, and discards the pixels immediately.

## 26. Roadmap
- [ ] Add multi-frame exponential moving average (EMA) smoothing to prevent single-frame state flicker.
- [ ] Add subject-disjoint cross-dataset validation.

## 27. License and Attribution
- Code licensed under **MIT License** (`LICENSE`).

## 28. References
1. He, K., et al. (2016). *Deep Residual Learning for Image Recognition*. CVPR.
