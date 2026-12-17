# Metodologi

- **Preprocessing (`224x224`):** Resize ke `224x224` RGB, penskalaan `[0, 1]`, dan normalisasi ImageNet (`mean=[0.485, 0.456, 0.406]`, `std=[0.229, 0.224, 0.225]`).
- **Model:** Membandingkan `baseline_majority`, `classical_hist_logreg` (histogram RGB/HSV + gradien Sobel + Logistic Regression), `mobilenet_v3_small`, dan `resnet18` (`CrossEntropyLoss` berbobot kelas, `AdamW` `lr=3e-4`, `CosineAnnealingLR`).
- **Lapisan Operasional Aplikasi:** *Presence gate* OpenCV (`CascadeClassifier`), ambang keyakinan (`confidence_threshold` -> `uncertain`), dan *temporal smoothing*.
