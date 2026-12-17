# Methodology

- **Preprocessing (`224x224`):** Resize to `224x224` RGB, scale `[0, 1]`, and apply ImageNet normalization (`mean=[0.485, 0.456, 0.406]`, `std=[0.229, 0.224, 0.225]`).
- **Models:** Benchmarks `baseline_majority`, `classical_hist_logreg` (RGB/HSV histograms + Sobel gradients + Logistic Regression), `mobilenet_v3_small`, and `resnet18` (class-weighted `CrossEntropyLoss`, `AdamW` `lr=3e-4`, `CosineAnnealingLR`).
- **Runtime Guards:** OpenCV `CascadeClassifier` presence gate, confidence threshold (`uncertain`), and temporal smoothing.
