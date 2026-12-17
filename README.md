# Day 63 — Study Focus Timer: Visual Focus & Engagement State Classifier

[![Series](https://img.shields.io/badge/100%20Days%20of%20Projects-Day%2063-10b981)](#1-project-title-dan-identitas-proyek)
[![Model](https://img.shields.io/badge/Champion-ResNet18%20ONNX%20(Opset%2017)-0ea5e9)](#20-model-architecture)
[![Test Macro-F1](https://img.shields.io/badge/Held--Out%20Macro--F1-1.0000-f59e0b)](#25-final-held-out-test-metrics)
[![CPU Latency](https://img.shields.io/badge/ONNX%20CPU-16.7%20ms-6366f1)](#28-model-artifacts-dan-inference-contracts)
[![Docs](https://img.shields.io/badge/Docs-Bahasa%20Indonesia%20%7C%20English-8b5cf6)](#45-references-dan-additional-documentation)

> **Navigasi Dokumentasi Lengkap:** [Dokumentasi Bahasa Indonesia (`docs/id/README.md`)](docs/id/README.md) · [English Documentation (`docs/en/README.md`)](docs/en/README.md) · [Panduan Coding Agent (`AGENTS.md`)](AGENTS.md)

## Live Application Preview — Study Focus Timer Studio

![Study Focus Timer Studio Live Screenshot](assets/screenshots/Gemini_Generated_Image_8d7f575a5ee4d01a.jpeg)

*Gambar 0 (`assets/screenshots/Gemini_Generated_Image_8d7f575a5ee4d01a.jpeg`): Tangkapan layar aplikasi **Study Focus Timer Studio** berjalan lokal di browser (`ONNX READY`) dengan wajah diblur untuk privasi — menampilkan Pomodoro Engine (`15:00`), Presence Gate OpenCV, slider Face Sensitivity (`55%`) & Min Confidence (`45%`), Temporal Smoothing (`Smooth (3)`), status prediksi `HIGHLY ENGAGED · 63.1%`, probability bars 3 kelas, grafik Session Focus Timeline, dan metrik Validation Macro-F1.*

---

## 1. Project Title dan Identitas Proyek

- **Nama Proyek:** Study Focus Timer Studio — Visual Focus & Engagement State Classifier
- **Seri:** 100 Days of Projects (Day 63)
- **Repository GitHub:** `https://github.com/MENSTRUE/study-focus-timer.git`
- **Tugas Utama:** Klasifikasi status fokus/keterlibatan belajar (*visual engagement classification*) secara *privacy-first* dari *frame* kamera atau unggahan gambar (`224x224` RGB) untuk mendukung sesi *Pomodoro Study Focus Timer* secara lokal tanpa menyimpan video maupun identitas.
- **Artefak Inferensi Utama:** `models/study_focus_timer.onnx` (ONNX opset 17, diekspor dari champion `models/resnet18.pt`, `max_abs_diff = 1.91e-06`, latensi median CPU `16,7 ms` pada benchmark ekspor).

## 2. Professional Overview

**Study Focus Timer Studio** adalah proyek *computer vision* dan aplikasi *Pomodoro workbench* *full-stack* yang mengaudit tiga sumber data keterlibatan belajar (`student_engagement_frames`, `student_engagement_multimodal`, dan `webcam_presence_headpose`), melatih serta membandingkan model *baseline* klasik dan *deep learning* (`baseline_majority`, `classical_hist_logreg`, `mobilenet_v3_small`, dan `resnet18`), mengekspor champion `resnet18` ke **ONNX Runtime CPU**, dan menyajikannya lewat **FastAPI** serta **React + TypeScript** dengan *presence gate* OpenCV, *confidence threshold*, *temporal smoothing*, *focus timeline*, dan ekspor CSV sesi secara lokal.

## 3. Executive Summary

- **Masalah:** Timer Pomodoro statis tidak memberi umpan balik apakah pengguna sedang fokus, terdistraksi/mengantuk, atau meninggalkan kursi—sementara perekaman video ke cloud menimbulkan risiko privasi.
- **Solusi:** Klasifikasi *frame* statis lokal berbasis `ResNet18` (ONNX CPU) yang dipadukan dengan *Pomodoro timer*, *presence gate* (`AWAY · NO PERSON`), *confidence threshold* (`UNCERTAIN`), *temporal smoothing*, grafik *Session Focus Timeline*, dan ekspor log CSV tanpa menyimpan video.
- **Hasil Kunci Held-Out Test (`n = 169` pada `student_engagement_frames`):**
  - **Test Macro-F1:** **`1,0000`** (*95% Bootstrap CI:* `1,0000–1,0000`).
  - **Test Balanced Accuracy & Accuracy:** **`1,0000`** (`disengaged: 58`, `highly_engaged: 52`, `moderately_engaged: 59`).
  - **Validasi ONNX:** `passed = True`, paritas numerik `max_abs_diff = 1.91e-06`, latensi median CPU `16,7 ms`.
  - **Temuan Kejujuran Ilmiah (*Domain Shift*):** Skor `1,0000` terukur pada *split* `test` dari `student_engagement_frames`; pengujian *out-of-domain* (seperti foto stok kafe atau membaca buku fisik menunduk) menunjukkan adanya *domain shift* dan potensi *shortcut learning* sehingga disertakan *confidence threshold* serta *presence gate*.

## 4. Real-World Problem Statement

Pelajar, mahasiswa, dan pekerja jarak jauh sering menggunakan teknik Pomodoro, tetapi sulit memantau konsistensi perhatian sepanjang sesi belajar tanpa kamera yang memakan bandwidth atau mengirim rekaman wajah ke server pihak ketiga. Proyek ini membangun pipeline klasifikasi *frame* lokal berbasis CPU yang memprioritaskan privasi (*zero video storage*).

## 5. Target Users dan Use Cases

- **Mahasiswa & Pelajar Mandiri:** Memantau ritme fokus saat sesi belajar di depan laptop/webcam dengan timer Pomodoro (`15m / 25m / 50m`) dan mengunduh ringkasan sesi ke CSV.
- **Pekerja Jarak Jauh / Pembelajar Daring:** Mendapatkan sinyal cepat saat teralihkan atau saat kursi kosong (`AWAY`), tanpa rekaman video tersimpan.
- **Engineer ML & Full-Stack:** Mempelajari alur audit multi-sumber, perbandingan *classical histogram + LogReg* vs CNN *pretrained*, ekspor ONNX, serta analisis *domain shift* yang jujur.

## 6. Objectives dan Research Questions

1. **RQ1 (Classical vs Pretrained CNN):** Seberapa besar keunggulan `mobilenet_v3_small` dan `resnet18` dibandingkan `baseline_majority` dan `classical_hist_logreg` (histogram warna RGB/HSV + gradien Sobel) pada **Validation Macro-F1**?
2. **RQ2 (ONNX CPU Fidelity & Speed):** Apakah `models/study_focus_timer.onnx` (`opset=17`) mempertahankan paritas numerik `< 1e-4` dan berjalan cepat di CPU?
3. **RQ3 (Out-of-Domain & Presence Reliability):** Bagaimana perilaku model saat menghadapi kursi kosong atau foto di luar distribusi dataset latih, dan bagaimana *presence gate* + *confidence threshold* membantu mengelolanya?

## 7. Scope dan Non-Goals

- **Dalam Cakupan (*In-Scope*):**
  - Klasifikasi *frame* statis (`224x224` RGB) ke dalam 3 kelas dataset (`disengaged`, `highly_engaged`, `moderately_engaged`), ditambah status operasional *presence gate* (`away`) dan ambang keyakinan (`uncertain`).
  - Timer Pomodoro, *local webcam check* (manual & interval), *upload frame*, grafik *Session Focus Timeline*, dan ekspor CSV sesi.
- **Di Luar Cakupan (*Non-Goals*):**
  - Diagnosis medis/psikologis (misalnya ADHD, depresi, kelelahan klinis) atau penilaian kinerja akademik/karyawan.
  - Pemodelan sekuens video temporal panjang (*video action/temporal transformers*), *face recognition* / identifikasi individu, atau pengawasan wajib (*surveillance*) tanpa persetujuan.

## 8. Before–Now–Next

- **Before (Baseline Awal):** `baseline_majority` hanya meraih `Val Macro-F1 = 0,1703` (`Balanced Acc = 0,3333`). `classical_hist_logreg` naik tajam ke `Val Macro-F1 = 0,9829`.
- **Now (Implementasi Terverifikasi):** `resnet18` terpilih sebagai champion dengan `Val Macro-F1 = 1,0000` dan `Test Macro-F1 = 1,0000` (`n = 169`), diekspor ke `models/study_focus_timer.onnx` (`diff = 1.91e-06`, `16,7 ms` CPU), lulus `4` uji API `pytest`, ter-push ke GitHub, dan berjalan di **Study Focus Timer Studio** (`http://localhost:8000`) lengkap dengan *presence gate* OpenCV (`opencv-python-headless<5.0`), *face sensitivity*, *min confidence*, dan *temporal smoothing*.
- **Next (Prioritas Pengembangan Berikutnya):** Menambahkan evaluasi lintas-subjek/lingkungan baru (*subject/environment-disjoint test*), memperbaiki pengecualian status `away` pada kalkulasi `ENGAGED RATIO`, dan pelacakan kehadiran/kepala yang lebih tahan terhadap sudut menunduk membaca buku fisik.

## 9. Current Implementation Status

| Komponen | Status | Bukti Terverifikasi |
|---|---|---|
| Pipeline Eksperimen Kaggle | **Implemented & Verified** | `notebooks/day63_study_focus_timer.ipynb`, `reports/test_metrics.json`, `reports/artifact_manifest.json` |
| Model Champion ONNX | **Implemented & Verified** | `models/study_focus_timer.onnx` (`passed: true`, `diff: 1.91e-06`, `16,7 ms` CPU) |
| Backend FastAPI + Presence Gate | **Implemented & Verified** | `backend/app/main.py`, `backend/app/inference/onnx_classifier.py`, `backend/tests/test_api.py` (`4 passed`) |
| Frontend Study Focus Timer Studio | **Implemented & Verified** | `frontend/src/pages/DashboardPage.tsx`, teruji langsung di browser (`ONNX READY`) |
| Screenshot Live Aplikasi | **Implemented & Verified** | `assets/screenshots/Gemini_Generated_Image_8d7f575a5ee4d01a.jpeg` (disematkan di atas README ini) |
| Dokumentasi Bilingual (`docs/id` & `docs/en`) | **Implemented & Verified** | `README.md` (45 bagian), `AGENTS.md`, README komponen, serta `docs/id/` & `docs/en/` |
| Evaluasi Lintas-Subjek & Deteksi Buku Fisik | **Planned (Belum Diimplementasikan)** | Tercatat pada Bagian 39–41 (*Limitations & Roadmap*) |

## 10. Key Features dan Feature Maturity

- **Pomodoro Timer Engine (`Verified`):** Preset durasi `15m / 25m / 50m`, tombol *Start Focus / Pause / Reset*, dan *progress bar* waktu.
- **Local Webcam & Manual Frame Upload (`Verified`):** Pengambilan *frame* lokal melalui `getUserMedia` (interval `Manual / 3s / 5s / 10s / 30s` atau *Check Focus Now*) maupun unggah berkas gambar (`JPG/PNG`) yang didekode di RAM tanpa menyimpan video.
- **Flexible Detection Tuning (`Verified`):** Toggle *Presence Gate* (deteksi wajah frontal + profil kiri/kanan via OpenCV `CascadeClassifier`), slider *Face Sensitivity* (`10%–100%`), slider *Min Confidence* (`25%–85%`), dan *Temporal Smoothing* (`1 / 3 / 5`).
- **Focus Timeline, Probability Bars & CSV Export (`Verified`):** Grafik *Session Focus Timeline (0–100)* SVG, *3-class softmax probability bars*, rincian latensi CPU (`PRE / ONNX / POST`), *Validation Macro-F1 benchmark*, dan unduhan CSV (`/api/session/csv`).

## 11. System Architecture

```mermaid
flowchart LR
    subgraph Client["Frontend (Study Focus Timer Studio — React + TS)"]
        PO[Pomodoro + Local Webcam / Upload + Tuning Sliders]
        FV[FocusViewport: State Badge + Probs + Focus Timeline]
        TR[TelemetryRail: Focus Score + Latency + CSV Export]
    end

    subgraph Server["Backend (FastAPI Modular Service)"]
        API["REST API (/api/analyze, /api/metrics, /api/session/*, /api/health)"]
        PG["OpenCV Presence Gate (Haar Frontal & Profile)"]
        ORT["ONNX Runtime CPU (models/study_focus_timer.onnx)"]
        SM["Temporal Smoothing + Anonymous Session Log"]
    end

    PO -->|Multipart Frame + Tuning Params| API
    API --> PG
    PG -->|No Face & Gate ON| SM
    PG -->|Face Detected / Gate OFF| ORT --> SM
    SM -->|State + Probabilities + Timeline + CSV| FV
    SM --> TR
```

## 12. End-to-End Workflow

1. **Audit 3 Sumber Dataset:** Memindai `student_engagement_frames` (`1.124` berkas), `student_engagement_multimodal` (`2.120` gambar + `2` tabel/json), dan `webcam_presence_headpose` (`11.379` gambar + `3` tabel/json).
2. **Validasi & Deduplikasi MD5:** Memilih `student_engagement_frames` sebagai korpus berlabel utama (`1.124` gambar bersih unik, `0` korup, `0` duplikat MD5).
3. **Stratified Split (`70/15/15`):** Membagi `1.124` gambar (`seed = 42`) menjadi `786` train, `169` validation, dan `169` test.
4. **Benchmark & Seleksi Champion:** Melatih dan membandingkan 4 model di validasi; memilih `resnet18` (`Val Macro-F1 = 1,0000`).
5. **Held-Out Test, ONNX Export & Studio Serving:** Mengevaluasi `resnet18` sekali di `test` (`Macro-F1 = 1,0000`), mengekspor ke `models/study_focus_timer.onnx`, memverifikasi paritas ONNX, dan melayaninya lewat FastAPI + React Studio.

## 13. Dataset Sources dan Provenance

Nama folder ketiga sumber data dalam paket Kaggle `loliwibu/day-63-dataset` (`/kaggle/input/datasets/loliwibu/day-63-dataset/day63_study_focus_timer`) adalah `student_engagement_frames`, `student_engagement_multimodal`, dan `webcam_presence_headpose`. URL hulu eksternal yang secara pasti identik dengan ketiga nama folder tersebut tidak tercatat dalam laporan audit lokal; di bawah ini dicantumkan bundel Kaggle yang dipakai beserta **kandidat dataset publik terkait** (perlu diverifikasi kecocokan skema dan sampelnya secara langsung):

| Sumber Data | Identitas & Tautan | Peran & Jumlah Berkas |
|---|---|---|
| **Primary Supervised Source (`student_engagement_frames`)** | Paket Kaggle: [`loliwibu/day-63-dataset`](https://www.kaggle.com/datasets/loliwibu/day-63-dataset) (`/kaggle/input/datasets/loliwibu/day-63-dataset/day63_study_focus_timer/student_engagement_frames`) · *Kandidat domain terkait (belum diverifikasi identik): [`7abushahla/Student-Engagement` (GitHub)](https://github.com/7abushahla/Student-Engagement)* | **Digunakan:** `1.124` gambar berlabel (3 kelas: `disengaged`, `highly_engaged`, `moderately_engaged`) |
| **Auxiliary Source 1 (`student_engagement_multimodal`)** | `/kaggle/input/datasets/loliwibu/day-63-dataset/day63_study_focus_timer/student_engagement_multimodal` · *Kandidat domain terkait (belum diverifikasi identik): [`colabsss/student-engagement-multimodal-dataset` (Kaggle)](https://www.kaggle.com/datasets/colabsss/student-engagement-multimodal-dataset)* | **Diaudit saja:** `2.120` gambar, `2` berkas tabular/json (`reports/auxiliary_sources_audit.json`) |
| **Auxiliary Source 2 (`webcam_presence_headpose`)** | `/kaggle/input/datasets/loliwibu/day-63-dataset/day63_study_focus_timer/webcam_presence_headpose` · *Kandidat domain terkait (belum diverifikasi identik): [`ETHZurich/biwi_kinect_head_pose` (Hugging Face)](https://huggingface.co/datasets/ETHZurich/biwi_kinect_head_pose)* | **Diaudit saja:** `11.379` gambar, `3` berkas tabular/json (`reports/auxiliary_sources_audit.json`) |

- **Status Tautan Sumber Hulu Asli:** URL hulu asli yang persis sama dengan ketiga nama subfolder tidak tercatat di berkas audit lokal; tautan di atas merujuk pada bundel Kaggle `loliwibu/day-63-dataset` dan kandidat dataset publik sejenis. Folder `datasets/` tidak disertakan di repository Git.

## 14. Dataset Licensing dan Attribution

- **Status Lisensi Dataset Hulu:** **Belum terverifikasi secara formal** (*Not yet verified* — tidak tercantum di laporan audit lokal maupun prompt eksperimen). Wajib diperiksa pada sumber pengunduhan dataset sebelum penggunaan komersial.
- **Kode Proyek ini:** Dilisensikan di bawah **MIT License** ([LICENSE](LICENSE)).

## 15. Dataset Discovery dan Audit

Berdasarkan `reports/dataset_audit.json` dan `reports/auxiliary_sources_audit.json`:
- **Sumber Utama (`student_engagement_frames`):** `1.124` gambar ditemukan -> **`1.124` gambar bersih & unik digunakan** (`0` duplikat MD5, `0` korup/terlalu kecil `< 32 px`).
- **Distribusi Kelas:** `moderately_engaged` (`389`), `disengaged` (`387`), `highly_engaged` (`348`).

![Dataset Class Distribution](assets/plots/01_dataset_overview.png)

*Gambar 1 (`assets/plots/01_dataset_overview.png`): Distribusi jumlah sampel per kelas pada split Train (`786`), Validation (`169`), dan Held-Out Test (`169`).*

## 16. Label / Class Definitions

Model ONNX `resnet18` mengeluarkan logit untuk **3 kelas dataset** (urutan terurut abjad pada `models/model_metadata.json`):
- `0`: **`disengaged`**
- `1`: **`highly_engaged`**
- `2`: **`moderately_engaged`**

Pada lapisan aplikasi (`backend/app/inference/onnx_classifier.py`), tersedia pula dua status operasional non-kelas-dataset: **`away`** (ketika *presence gate* aktif dan wajah tidak terdeteksi) dan **`uncertain`** (ketika probabilitas maksimum di bawah `confidence_threshold`).

## 17. Data Cleaning dan Preprocessing

1. **Integritas & Deduplikasi:** Verifikasi `PIL.Image.verify()`, batas minimum dimensi `32x32`, dan deduplikasi MD5 (`0` duplikat ditemukan pada sampel `1.124`).
2. **Preprocessing Model (`224x224`):** Resize ke `(224, 224)`, konversi RGB, skala `[0.0, 1.0]`, dan normalisasi ImageNet (`mean=[0.485, 0.456, 0.406]`, `std=[0.229, 0.224, 0.225]`).
3. **Augmentasi Pelatihan:** `RandomHorizontalFlip(p=0.5)`, `ColorJitter(brightness=0.18, contrast=0.18, saturation=0.12)`, dan `RandomRotation(8)` hanya pada *train split*.

## 18. Dataset Split dan Sample Distribution

Pembagian berstrata (`seed = 42`, `reports/split_summary.csv`):

| Split | `disengaged` | `highly_engaged` | `moderately_engaged` | Total |
|---|---:|---:|---:|---:|
| **Train (70%)** | 271 | 244 | 271 | **786** |
| **Validation (15%)** | 58 | 52 | 59 | **169** |
| **Test Held-Out (15%)** | 58 | 52 | 59 | **169** |
| **Total** | **387** | **348** | **389** | **1.124** |

## 19. Duplicate / Leakage Assessment

Berdasarkan `reports/leakage_audit.json`:
- **MD5 Deduplication:** `true` (`0` duplikat biner eksak dihapus).
- **Split Disjointness:** Indeks `train`, `val`, dan `test` terverifikasi saling lepas (*disjoint*).
- **Keterbatasan Kebocoran Kelompok (*Group/Session Leakage*):** Audit saat ini memverifikasi ketidakadaan duplikat biner MD5 dan *disjoint* indeks baris, tetapi belum melakukan *group split* berdasarkan subjek/video/sesi perekaman. Karena itu, skor `1,0000` pada *held-out test* perlu dibaca dengan hati-hati saat menggeneralisasi ke orang atau ruangan baru.

## 20. Model Architecture

- **Champion (`resnet18`):** *Pretrained ResNet18* (`torchvision.models.resnet18`) dengan lapisan klasifikasi akhir (`fc`) disesuaikan ke `3` kelas keterlibatan belajar.
- **Pembanding Neural (`mobilenet_v3_small`):** Arsitektur ringan *MobileNetV3-Small* (`classifier[-1]` -> `3` kelas).
- **Pembanding Klasik (`classical_hist_logreg`):** Histogram warna RGB + HSV + magnitudo gradien Sobel (`112` fitur ter-normalisasi L2) + `StandardScaler` + `LogisticRegression(class_weight="balanced")`.
- **Baseline:** `baseline_majority` (selalu memprediksi kelas mayoritas `train`).

## 21. Experiment Design dan Baseline

Semua kandidat dibandingkan pada *validation set* (`n = 169`) menggunakan **Macro-F1** sebagai metrik utama serta **Balanced Accuracy** dan **Accuracy** sebagai metrik pendukung.

## 22. Training Configuration

Berdasarkan `reports/experiment_config.json` (Kaggle `Tesla T4`, Python `3.13.16`, PyTorch `2.11.0+cu130`):
- **Seed:** `42` · **Resolusi:** `224x224` · **Batch Size:** `32` · **Epochs:** `10` · **Patience:** `4`
- **Optimizer & Loss:** `AdamW(lr = 3e-4, weight_decay = 1e-4)`, `CosineAnnealingLR`, mixed precision (`torch.amp`), dan `CrossEntropyLoss` berbobot kelas dari *train set*.

## 23. Champion Model Selection Logic

Dipilih secara ketat berdasarkan **Validation Macro-F1 tertinggi** (`reports/validation_selection.json`): `resnet18` mencapai `1,0000` di validasi (unggul atas `mobilenet_v3_small` `0,9883`, `classical_hist_logreg` `0,9829`, dan `baseline_majority` `0,1703`).

## 24. Validation Metrics

Dari `reports/validation_comparison.csv` (`n = 169`):

| Model | Neural | Val Macro-F1 | Val Balanced Acc | Val Accuracy |
|---|---:|---:|---:|---:|
| `baseline_majority` | Tidak | 0,1703 | 0,3333 | 0,3432 |
| `classical_hist_logreg` | Tidak | 0,9829 | 0,9831 | 0,9822 |
| `mobilenet_v3_small` | Ya | 0,9883 | 0,9886 | 0,9882 |
| **`resnet18` (Champion)** | **Ya** | **1,0000** | **1,0000** | **1,0000** |

![Learning Curves](assets/plots/02_learning_curves.png)

*Gambar 2 (`assets/plots/02_learning_curves.png`): Kurva training cross-entropy loss (kiri) dan Validation Macro-F1 (kanan) untuk `mobilenet_v3_small` dan `resnet18`.*

## 25. Final Held-Out Test Metrics

Evaluasi akhir dilakukan **satu kali** pada *held-out test set* (`n = 169`) menggunakan `resnet18` (`reports/test_metrics.json`):

| Metrik Held-Out Test | Nilai | Catatan / Interval Kepercayaan |
|---|---:|---|
| **Test Macro-F1 (Primary)** | **`1,0000`** | **95% Bootstrap CI (500 resamples): `1,0000 – 1,0000`** |
| **Test Balanced Accuracy** | **`1,0000`** | Rata-rata recall seimbang lintas 3 kelas |
| **Test Accuracy** | **`1,0000`** | `169 / 169` prediksi benar pada held-out test set |

![Held-Out Test Evaluation](assets/plots/03_test_evaluation.png)

*Gambar 3 (`assets/plots/03_test_evaluation.png`): Confusion matrix held-out test (kiri) dan skor F1 per kelas (kanan) untuk champion `resnet18`.*

## 26. Per-Class Metrics dan Confusion Matrix

Berdasarkan `reports/test_per_class_metrics.csv` dan `reports/test_metrics.json` (`n = 169`):

| Kelas (`class_name`) | Precision | Recall | F1-Score | Support |
|---|---:|---:|---:|---:|
| `disengaged` | 1,0000 | 1,0000 | 1,0000 | 58 |
| `highly_engaged` | 1,0000 | 1,0000 | 1,0000 | 52 |
| `moderately_engaged` | 1,0000 | 1,0000 | 1,0000 | 59 |

Confusion matrix (`3x3`, baris = *True*, kolom = *Predicted*): `[ [58, 0, 0], [0, 52, 0], [0, 0, 59] ]`.

![Test Predictions Grid](assets/examples/test_predictions_grid.png)

*Gambar 4 (`assets/examples/test_predictions_grid.png`): Contoh prediksi nyata pada sampel held-out test beserta label target, prediksi, dan probabilitas tertinggi.*

## 27. Error Analysis dan Results Interpretation

- **Di Dalam Dataset (`student_engagement_frames`):** `resnet18` mencapai skor sempurna (`1,0000`) pada *validation* dan *held-out test*. Namun, karena `classical_hist_logreg` (fitur warna & tepi saja) juga mencapai `0,9829`, ada indikasi kuat bahwa fitur warna/latar/sesi pada dataset berkontribusi besar terhadap pemisahan kelas.
- **Di Luar Distribusi (*Domain Shift* Saat Uji Aplikasi):** Pada pengujian *out-of-domain* (misalnya foto stok kafe dengan pencahayaan berbeda atau pose menunduk membaca buku fisik), probabilitas dapat terbelah atau mengarah ke `disengaged`—sehingga *presence gate* (`AWAY`) dan *min confidence threshold* (`UNCERTAIN`) penting agar aplikasi tidak memberi label yang keliru secara membabi buta.
- **Catatan UI Teramati:** Pada pengujian awal UI, metrik `ENGAGED RATIO` di *Telemetry Rail* sempat menghitung `100%` saat log berisi `away` karena pengecualian status `away` belum diterapkan pada rumus rasio di sisi frontend.

## 28. Model Artifacts dan Inference Contracts

| Berkas | Format | Peran |
|---|---|---|
| `models/study_focus_timer.onnx` | ONNX Opset 17 | Model inferensi CPU utama (`diff = 1.91e-06`, `16,7 ms` median CPU) |
| `models/resnet18.pt` | PyTorch `state_dict` | Checkpoint champion `ResNet18` |
| `models/mobilenet_v3_small.pt` | PyTorch `state_dict` | Checkpoint pembanding `MobileNetV3-Small` |
| `models/model_metadata.json` | JSON | Daftar kelas, normalisasi ImageNet, dan hasil validasi ONNX |

- **Kontrak Tensor ONNX:** Input `image` (`float32`, `[batch, 3, 224, 224]`, ternormalisasi ImageNet) -> Output `logits` (`float32`, `[batch, 3]`).

## 29. Backend dan API Capabilities

Backend berada di `backend/app/`:
- `GET /api/health` — Status kesiapan model ONNX dan daftar kelas.
- `GET /api/metrics` — Metrik validasi, held-out test, metrik per kelas, dan metadata model.
- `POST /api/analyze` — Menerima *frame* (`multipart/form-data`) + parameter `presence_gate`, `presence_sensitivity`, `confidence_threshold`, `smoothing_window`, menjalankan deteksi wajah OpenCV & inferensi ONNX CPU, lalu mengembalikan status, probabilitas, skor fokus, latensi, dan log sesi.
- `GET /api/session/logs`, `DELETE /api/session/logs`, `GET /api/session/csv` — Mengelola dan mengunduh log sesi anonim dalam format CSV.

## 30. Frontend dan User Workflow

Antarmuka **Study Focus Timer Studio** (`frontend/src/`) terdiri dari:
1. **Pomodoro & Tuning Rail (Kiri):** Timer `15m / 25m / 50m`, kontrol *Local Webcam* + interval *auto-check*, pengaturan *Presence Gate*, *Face Sensitivity*, *Min Confidence*, *Temporal Smoothing*, serta unggah *study frame*.
2. **Focus Viewport & Timeline (Tengah):** Tampilan kamera/frame, badge status (`HIGHLY ENGAGED`, `MODERATELY ENGAGED`, `DISENGAGED`, `AWAY · NO PERSON`, atau `UNCERTAIN`), *probability bars*, dan grafik *Session Focus Timeline (0–100)*.
3. **Telemetry Rail (Kanan):** Skor fokus rata-rata, rasio keterlibatan, rincian latensi CPU (`PRE / ONNX / POST`), grafik *Validation Macro-F1*, dan ekspor CSV.

## 31. Repository Structure Aktual

```text
study-focus-timer/
├── README.md
├── AGENTS.md
├── LICENSE
├── .gitignore
├── .env.example
├── notebooks/
│   ├── README.md
│   └── day63_study_focus_timer.ipynb
├── models/
│   ├── README.md
│   ├── study_focus_timer.onnx
│   ├── resnet18.pt
│   ├── mobilenet_v3_small.pt
│   └── model_metadata.json
├── reports/
│   ├── README.md
│   └── (*.json, *.csv)
├── assets/
│   ├── README.md
│   ├── plots/
│   ├── examples/
│   ├── screenshots/
│   └── diagrams/
├── backend/
│   ├── README.md
│   ├── AGENTS.md
│   ├── requirements.txt
│   ├── app/
│   └── tests/
├── frontend/
│   ├── README.md
│   ├── AGENTS.md
│   ├── package.json
│   └── src/
├── docs/
│   ├── README.md
│   ├── id/
│   └── en/
└── scripts/
    ├── README.md
    └── verify_repo.py
```

## 32. Hardware / Software Requirements

- **Inferensi Lokal:** CPU modern, RAM minimal 2 GB, Python `3.10+` (`3.11.9` teruji), `opencv-python-headless>=4.10.0,<5.0` (wajib `<5.0` agar `cv2.CascadeClassifier` tersedia), Node.js `18+`.
- **Pelatihan Ulang Notebook:** GPU NVIDIA (teruji di Kaggle `Tesla T4`), PyTorch `2.11+`.

## 33. Installation dan Environment Setup

```powershell
git clone https://github.com/MENSTRUE/study-focus-timer.git
Set-Location study-focus-timer
pip install -r backendequirements.txt
Set-Location frontend
npm install
Set-Location ..
```

## 34. How to Run dan Example Commands

```powershell
# 1. Build frontend ke frontend/dist/
Set-Location frontend
npm run build
Set-Location ..

# 2. Jalankan FastAPI + ONNX CPU
$env:PYTHONPATH = "$PWDackend"
uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

Buka `http://localhost:8000` di browser.

## 35. End-to-End Testing

```powershell
python scriptserify_repo.py
pytest backend	ests -v
```

## 36. Reproducibility dan Experiment Lineage

Eksperimen dikunci pada `seed = 42` (`notebooks/day63_study_focus_timer.ipynb`) dengan manifest SHA-256 di `reports/artifact_manifest.json`. Lihat [docs/id/reproducibility.md](docs/id/reproducibility.md).

## 37. Deployment Readiness dan Guidance

- **Status:** Prototipe riset fungsional siap pakai secara lokal (*single-node CPU*). Lihat [docs/id/deployment.md](docs/id/deployment.md) dan [docs/en/deployment.md](docs/en/deployment.md).

## 38. Security, Privacy, dan Data Handling

- *Frame* kamera maupun gambar yang diunggah diproses sementara di memori (`io.BytesIO`), tidak ditulis ke disk, dan tidak dikirim ke layanan eksternal.

## 39. Known Limitations

1. **Potensi *Domain Shift* & *Shortcut Learning*:** Skor `1,0000` terukur pada *split* `test` dari `student_engagement_frames`; pada lingkungan/pencahayaan atau foto di luar domain (mis. foto kafe atau membaca buku fisik menunduk), akurasi dapat menurun.
2. **Evaluasi *Split* Acak per Frame:** Belum dilakukan evaluasi *group split* berdasarkan subjek/sesi perekaman.
3. **Detektor Wajah Klasik (`Haar Cascade`):** Membutuhkan `opencv-python-headless<5.0` dan dapat terlewat bila wajah sangat menunduk atau minim cahaya jika sensitivitas terlalu rendah.

## 40. Claim Boundaries

- **Terverifikasi:** Klasifikasi 3 kelas pada *held-out test* (`n = 169`) `student_engagement_frames` (`Macro-F1 = 1,0000`), paritas ONNX (`diff = 1.91e-06`, `16,7 ms` CPU), 4 unit/API test `pytest` lulus, serta aplikasi lokal FastAPI + React.
- **Tidak Diklaim:** Diagnosis medis/psikologis, pengenalan identitas wajah, atau pemantauan wajib.

## 41. Roadmap dan Improvement Priorities

- **P1 (Prioritas Tinggi):** Evaluasi lintas-subjek/lingkungan dan perbaikan pengecualian status `away` pada kalkulasi *Engaged Ratio* di frontend.
- **P2 (Prioritas Menengah):** Integrasi deteksi postur/kepala yang lebih adaptif untuk aktivitas belajar non-layar (seperti membaca buku/menulis).

## 42. Troubleshooting

- **`AttributeError: module 'cv2' has no attribute 'CascadeClassifier'`:** Pastikan terpasang `opencv-python-headless>=4.10.0,<5.0` (bukan OpenCV 5.x).
- **`ModuleNotFoundError: No module named 'app'`:** Set `$env:PYTHONPATH = "$PWDackend"` sebelum menjalankan `uvicorn app.main:app`.

## 43. FAQ

- **Apakah kamera merekam video saya?** Tidak. Pengambilan *frame* dilakukan per snapshot saat *auto-check* atau klik manual, diproses di RAM, dan tidak disimpan sebagai video.
- **Mengapa kursi kosong bisa terdeteksi `AWAY`?** Karena *Presence Gate* OpenCV memeriksa keberadaan wajah sebelum menjalankan ResNet18.

## 44. License dan Third-Party Attribution

- Kode proyek ini dilisensikan di bawah **MIT License** ([LICENSE](LICENSE)).

## 45. References dan Additional Documentation

- **Referensi:** He, K., Zhang, X., Ren, S., & Sun, J. (2016). *Deep Residual Learning for Image Recognition*. CVPR.
- **Dokumentasi Bilingual:**
  - **Bahasa Indonesia (`docs/id/`):** [README](docs/id/README.md) · [Dataset Provenance](docs/id/dataset_provenance.md) · [Methodology](docs/id/methodology.md) · [Experiments](docs/id/experiments.md) · [Model Card](docs/id/model_card.md) · [Evaluation](docs/id/evaluation.md) · [Architecture](docs/id/architecture.md) · [Reproducibility](docs/id/reproducibility.md) · [Deployment](docs/id/deployment.md) · [Limitations](docs/id/limitations.md) · [Troubleshooting](docs/id/troubleshooting.md)
  - **English (`docs/en/`):** [README](docs/en/README.md) · [Dataset Provenance](docs/en/dataset_provenance.md) · [Methodology](docs/en/methodology.md) · [Experiments](docs/en/experiments.md) · [Model Card](docs/en/model_card.md) · [Evaluation](docs/en/evaluation.md) · [Architecture](docs/en/architecture.md) · [Reproducibility](docs/en/reproducibility.md) · [Deployment](docs/en/deployment.md) · [Limitations](docs/en/limitations.md) · [Troubleshooting](docs/en/troubleshooting.md)
