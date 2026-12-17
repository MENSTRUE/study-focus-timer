# Experiments & Champion Selection

- **Config:** `seed = 42`, `batch_size = 32`, `epochs = 10`, `patience = 4` on Kaggle `Tesla T4` GPU.
- **Validation (`n = 169`):** `resnet18` (`1.0000`), `mobilenet_v3_small` (`0.9883`), `classical_hist_logreg` (`0.9829`), `baseline_majority` (`0.1703`).
- **Selection Logic:** `resnet18` achieved the highest **Validation Macro-F1 (`1.0000`)**.
