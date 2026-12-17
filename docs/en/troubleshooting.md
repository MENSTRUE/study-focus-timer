# Troubleshooting Guide

- **`cv2` missing `CascadeClassifier`:** Install `opencv-python-headless>=4.10.0,<5.0` (avoid OpenCV 5.x).
- **`ModuleNotFoundError: No module named 'app'`:** Set `$env:PYTHONPATH = "$PWD\backend"` before starting Uvicorn.
