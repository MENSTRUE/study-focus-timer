# Eksperimen & Seleksi Champion

- **Konfigurasi:** `seed = 42`, `batch_size = 32`, `epochs = 10`, `patience = 4` pada GPU Kaggle `Tesla T4`.
- **Hasil Validasi (`n = 169`):** `resnet18` (`1,0000`), `mobilenet_v3_small` (`0,9883`), `classical_hist_logreg` (`0,9829`), `baseline_majority` (`0,1703`).
- **Alasan Pemilihan Champion:** `resnet18` mencapai **Validation Macro-F1 tertinggi (`1,0000`)**.
