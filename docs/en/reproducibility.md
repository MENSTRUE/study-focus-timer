# Reproducibility, Backup & Disaster Recovery

## 1. Running Without Retraining
```powershell
git clone https://github.com/MENSTRUE/study-focus-timer.git
Set-Location study-focus-timer
pip install -r backend\requirements.txt
pytest backend\tests -v
Set-Location frontend && npm install && npm run build && Set-Location ..
$env:PYTHONPATH = "$PWD\backend"
uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

## 2. SHA-256 Checksum Verification
```powershell
Get-FileHash models\study_focus_timer.onnx, models\resnet18.pt, models\mobilenet_v3_small.pt, models\model_metadata.json -Algorithm SHA256
```

## 3. Backup & Disaster Recovery
Source code, reports, and ONNX weights are stored on GitHub (`main`), allowing full CPU execution without retraining. Retain `day-63-dataset` separately if retraining `notebooks/day63_study_focus_timer.ipynb` (`seed = 42`) is needed later.
