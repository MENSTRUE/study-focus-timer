# Arsitektur Sistem — Study Focus Timer (Day 63)
Frontend React Pomodoro Focus Studio mengirim snapshot lokal (webcam atau unggah gambar) ke FastAPI `POST /api/analyze`, diproses oleh `models/study_focus_timer.onnx` (`224x224` ImageNet norm) di CPU, dan mengembalikan probabilitas 3 kelas + skor fokus tanpa menyimpan piksel ke disk.
