# Reproduksibilitas, Backup & Disaster Recovery

## 1. Menjalankan Tanpa Training Ulang
```powershell
git clone https://github.com/MENSTRUE/study-focus-timer.git
Set-Location study-focus-timer
pip install -r backend\requirements.txt
pytest backend\tests -v
Set-Location frontend && npm install && npm run build && Set-Location ..
$env:PYTHONPATH = "$PWD\backend"
uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

## 2. Verifikasi Checksum SHA-256
```powershell
Get-FileHash models\study_focus_timer.onnx, models\resnet18.pt, models\mobilenet_v3_small.pt, models\model_metadata.json -Algorithm SHA256
```

## 3. Backup & Pemulihan Bencana
Kode, laporan, dan model ONNX tersimpan di GitHub (`main`) sehingga aplikasi dapat dijalankan ulang di CPU tanpa GPU maupun *retraining*. Simpan arsip dataset `day-63-dataset` secara terpisah bila sewaktu-waktu ingin melatih ulang notebook (`seed = 42`).
