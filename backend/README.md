# Backend — Study Focus Timer (FastAPI + ONNX Runtime)

Modular CPU inference backend serving `models/study_focus_timer.onnx` (`resnet18`, `16.7 ms` CPU) with stateless RAM decoding and anonymous focus timeline logging.

## Run & Test
```powershell
pip install -r backendequirements.txt
pytest backend	ests -v
$env:PYTHONPATH = "$PWDackend"
uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```
