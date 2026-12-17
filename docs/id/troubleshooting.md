# Pemecahan Masalah

- **`cv2` tanpa `CascadeClassifier`:** Pasang `opencv-python-headless>=4.10.0,<5.0` (hindari OpenCV 5.x).
- **`ModuleNotFoundError: No module named 'app'`:** Set `$env:PYTHONPATH = "$PWD\backend"` sebelum menjalankan Uvicorn.
