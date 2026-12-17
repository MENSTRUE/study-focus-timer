# Evaluasi Held-Out Test & Analisis Galat

- **Held-Out Test (`n = 169`):** Macro-F1 **`1,0000`** (`95% CI: 1,0000–1,0000`), Balanced Accuracy **`1,0000`**, Accuracy **`1,0000`**.
- **Per Kelas:** `disengaged` (`58`), `highly_engaged` (`52`), dan `moderately_engaged` (`59`) seluruhnya `1,0000`.
- **Analisis Galat & Domain Shift:** Skor sempurna pada *split* `test` tidak menjamin kebal terhadap *domain shift* pada foto di luar domain (misalnya foto stok kafe atau pose menunduk membaca buku fisik), sehingga *presence gate* dan *min confidence* disediakan di aplikasi.
