# System Architecture — Study Focus Timer (Day 63)
React Pomodoro Focus Studio sends local snapshots (webcam or uploaded frame) to FastAPI `POST /api/analyze`, runs `models/study_focus_timer.onnx` (`224x224` ImageNet norm) on CPU, and returns 3-class probabilities + focus score with zero disk retention.
