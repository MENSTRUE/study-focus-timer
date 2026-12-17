# Day 63 — Study Focus Timer: Visual Focus & Engagement State Classifier

[![Series](https://img.shields.io/badge/100%20Days%20of%20Projects-Day%2063-10b981)](#1-project-overview--identity)
[![Model](https://img.shields.io/badge/Champion-ResNet18%20ONNX%20(Opset%2017)-0ea5e9)](#6-model-architecture--training-configuration)
[![Test Macro-F1](https://img.shields.io/badge/Held--Out%20Macro--F1-1.0000-f59e0b)](#8-held-out-test-metrics-n--169)
[![CPU Latency](https://img.shields.io/badge/ONNX%20CPU-16.7%20ms-6366f1)](#6-model-architecture--training-configuration)
[![Docs](https://img.shields.io/badge/Docs-Bahasa%20Indonesia%20%7C%20English-8b5cf6)](#11-additional-documentation)

> **Navigasi Dokumentasi Lengkap:** [Dokumentasi Bahasa Indonesia (`docs/id/README.md`)](docs/id/README.md) · [English Documentation (`docs/en/README.md`)](docs/en/README.md) · [Panduan Coding Agent (`AGENTS.md`)](AGENTS.md)

## Live Application Preview — Study Focus Timer Studio

![Study Focus Timer Studio Live Screenshot](assets/screenshots/Gemini_Generated_Image_8d7f575a5ee4d01a.jpeg)

*Gambar 0 (`assets/screenshots/Gemini_Generated_Image_8d7f575a5ee4d01a.jpeg`): Tangkapan layar aplikasi **Study Focus Timer Studio** berjalan lokal di browser (`ONNX READY`) dengan wajah diblur untuk privasi — menampilkan Pomodoro Engine (`15:00`), Presence Gate OpenCV, slider Face Sensitivity & Min Confidence, Temporal Smoothing (`Smooth (3)`), status prediksi `HIGHLY ENGAGED · 63.1%`, probability bars 3 kelas, grafik Session Focus Timeline, dan metrik Validation Macro-F1.*

---

## 1. Project Overview & Identity
- **Nama Proyek:** Study Focus Timer Studio — Visual Focus & Engagement State Classifier
- **Seri:** 100 Days of Projects (Day 63)
- **Repository GitHub:** `https://github.com/MENSTRUE/study-focus-timer.git`
- **Tugas Utama:** Klasifikasi status fokus/keterlibatan belajar (*visual engagement classification*) secara *privacy-first* dari *frame* kamera atau unggahan gambar (`224x224` RGB) menggunakan **ResNet18 ONNX (`opset=17`)** di CPU.

## 2. Problem Statement
Timer Pomodoro statis tidak mengetahui apakah pengguna sedang fokus, terdistraksi/mengantuk, atau meninggalkan kursi. **Study Focus Timer Studio** menambahkan umpan balik status fokus lokal berbasis CPU tanpa menyimpan rekaman video maupun identitas ke server.

## 3. Before–Now–Next
- **Before:** Majority baseline hanya meraih `Val Macro-F1 = 0,1703`; `classical_hist_logreg` (histogram warna RGB/HSV + gradien Sobel) meraih `0,9829`.
- **Now:** Champion `resnet18` meraih `Val Macro-F1 = 1,0000` dan `Held-Out Test Macro-F1 = 1,0000` (`n = 169`), diekspor ke `models/study_focus_timer.onnx` (`diff = 1.91e-06`, `16,7 ms` CPU), lulus `4` uji API `pytest`, serta berjalan di UI React 3-kolom dengan **OpenCV Presence Gate**, **Face Sensitivity**, **Min Confidence**, dan **Temporal Smoothing**.
- **Next:** Melakukan evaluasi *subject-disjoint* pada data eksternal/baru dan memperbaiki pengecualian status `away` pada kalkulasi `ENGAGED RATIO`.

## 4. Dataset Sources dan Provenance

Nama folder ketiga sumber data dalam paket Kaggle `loliwibu/day-63-dataset` (`/kaggle/input/datasets/loliwibu/day-63-dataset/day63_study_focus_timer`) adalah `student_engagement_frames`, `student_engagement_multimodal`, dan `webcam_presence_headpose`. Penelusuran web publik tidak menemukan URL hulu eksternal yang secara pasti identik dengan ketiga nama folder tersebut sehingga sumber aslinya dicatat secara jujur dan transparan di bawah ini (bersama kandidat dataset publik terkait yang paling mendekati domainnya):

| Sumber Data | Identitas & Tautan | Peran & Jumlah Berkas |
|---|---|---|
| **Primary Supervised Source (`student_engagement_frames`)** | Paket Kaggle: [`loliwibu/day-63-dataset`](https://www.kaggle.com/datasets/loliwibu/day-63-dataset) (`/kaggle/input/datasets/loliwibu/day-63-dataset/day63_study_focus_timer/student_engagement_frames`) · *URL hulu spesifik folder tidak terverifikasi publik; kandidat domain terkait: [`7abushahla/Student-Engagement` (GitHub)](https://github.com/7abushahla/Student-Engagement)* | **Digunakan:** `1.124` gambar berlabel (3 kelas: `disengaged`, `highly_engaged`, `moderately_engaged`) |
| **Auxiliary Source 1 (`student_engagement_multimodal`)** | `/kaggle/input/datasets/loliwibu/day-63-dataset/day63_study_focus_timer/student_engagement_multimodal` · *URL hulu spesifik folder tidak terverifikasi publik; kandidat domain terkait: [`colabsss/student-engagement-multimodal-dataset` (Kaggle)](https://www.kaggle.com/datasets/colabsss/student-engagement-multimodal-dataset)* | **Diaudit saja:** `2.120` gambar, `2` berkas tabular/json (`reports/auxiliary_sources_audit.json`) |
| **Auxiliary Source 2 (`webcam_presence_headpose`)** | `/kaggle/input/datasets/loliwibu/day-63-dataset/day63_study_focus_timer/webcam_presence_headpose` · *URL hulu spesifik folder tidak terverifikasi publik; kandidat domain terkait: [`ETHZurich/biwi_kinect_head_pose` (Hugging Face)](https://huggingface.co/datasets/ETHZurich/biwi_kinect_head_pose)* | **Diaudit saja:** `11.379` gambar, `3` berkas tabular/json (`reports/auxiliary_sources_audit.json`) |

- **Status Tautan Sumber Hulu Asli:** URL hulu asli yang persis sama dengan nama subfolder `student_engagement_frames`, `student_engagement_multimodal`, dan `webcam_presence_headpose` tidak tercatat di berkas audit lokal maupun terindeks langsung sebagai URL yang identik di publik; tautan di atas merujuk pada bundel Kaggle `loliwibu/day-63-dataset` dan kandidat dataset publik sejenis yang perlu diverifikasi kecocokan skema/sampelnya secara langsung.
- **Status Lisensi Dataset Hulu:** **Belum terverifikasi secara formal** (*Not yet verified*). Periksa kartu dataset pada sumber pengunduhan sebelum penggunaan komersial.
- **Penyimpanan Lokal:** Folder `datasets/` tidak disertakan di Git.

![Dataset Class Distribution](assets/plots/01_dataset_overview.png)

*Gambar 1 (`assets/plots/01_dataset_overview.png`): Distribusi jumlah sampel per kelas pada split Train (`786`), Validation (`169`), dan Held-Out Test (`169`).*

## 5. Dataset Split & Leakage Audit
- **Deduplikasi MD5:** `0` duplikat biner eksak, `0` gambar korup/terlalu kecil (`< 32 px`).
- **Stratified Split (`seed = 42`):** Train `786` (`disengaged: 271`, `highly_engaged: 244`, `moderately_engaged: 271`), Validation `169` (`58 / 52 / 59`), Test Held-Out `169` (`58 / 52 / 59`).
- **Keterbatasan Audit:** Audit memverifikasi *disjoint* indeks baris dan MD5, belum melakukan *group split* per subjek/sesi perekaman.

## 6. Model Architecture & Training Configuration
- **Champion:** Pretrained `ResNet18` (`fc` -> `3` kelas), dilatih `10` epoch (`AdamW`, `lr = 3e-4`, `CosineAnnealingLR`, `CrossEntropyLoss` berbobot kelas, `batch_size = 32`, `img_size = 224`) di GPU Kaggle `Tesla T4`.
- **Preprocessing:** Resize `224x224` RGB, skala `[0, 1]`, normalisasi ImageNet (`mean=[0.485, 0.456, 0.406]`, `std=[0.229, 0.224, 0.225]`).
- **Artefak ONNX:** `models/study_focus_timer.onnx` (`opset=17`), paritas numerik `max_abs_diff = 1.91e-06`, latensi median CPU `16,7 ms`.

## 7. Validation Metrics & Champion Selection
Dari `reports/validation_comparison.csv` (`n = 169`):

| Model | Neural | Val Macro-F1 | Val Balanced Acc | Val Accuracy |
|---|---:|---:|---:|---:|
| `baseline_majority` | Tidak | 0,1703 | 0,3333 | 0,3432 |
| `classical_hist_logreg` | Tidak | 0,9829 | 0,9831 | 0,9822 |
| `mobilenet_v3_small` | Ya | 0,9883 | 0,9886 | 0,9882 |
| **`resnet18` (Champion)** | **Ya** | **1,0000** | **1,0000** | **1,0000** |

![Learning Curves](assets/plots/02_learning_curves.png)

*Gambar 2 (`assets/plots/02_learning_curves.png`): Kurva training loss (kiri) dan Validation Macro-F1 (kanan).*

## 8. Held-Out Test Metrics (`n = 169`)
- **Test Macro-F1:** **`1,0000`** (`95% Bootstrap CI: 1,0000 – 1,0000`)
- **Test Balanced Accuracy & Accuracy:** **`1,0000`** (`disengaged: 58`, `highly_engaged: 52`, `moderately_engaged: 59`).

![Held-Out Test Evaluation](assets/plots/03_test_evaluation.png)

*Gambar 3 (`assets/plots/03_test_evaluation.png`): Confusion matrix held-out test (kiri) dan skor F1 per kelas (kanan).*

![Test Predictions Grid](assets/examples/test_predictions_grid.png)

*Gambar 4 (`assets/examples/test_predictions_grid.png`): Contoh prediksi nyata pada sampel held-out test.*

## 9. Limitations & Domain Shift
- Skor `1,0000` terukur pada *split* `test` `student_engagement_frames` tanpa pemisahan subjek/sesi; hasil pada foto atau lingkungan baru (*out-of-domain*, misalnya foto stok kafe atau membaca buku fisik menunduk) dapat mengalami penurunan akurasi.
- *Presence Gate* OpenCV (`opencv-python-headless>=4.10.0,<5.0`) ditambahkan untuk menangani kursi kosong (`AWAY · NO PERSON`) dan slider *Min Confidence* untuk menandai prediksi ragu-ragu (`UNCERTAIN`).

## 10. Quick Start & Verification
```powershell
git clone https://github.com/MENSTRUE/study-focus-timer.git
Set-Location study-focus-timer
pip install -r backendequirements.txt
pytest backend	ests -v
python scriptserify_repo.py

Set-Location frontend
npm install
npm run build
Set-Location ..

$env:PYTHONPATH = "$PWDackend"
uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

## 11. Additional Documentation
- **Bahasa Indonesia (`docs/id/`):** [README](docs/id/README.md) · [Dataset Provenance](docs/id/dataset_provenance.md) · [Model Card](docs/id/model_card.md) · [Evaluation](docs/id/evaluation.md) · [Reproducibility](docs/id/reproducibility.md) · [Limitations](docs/id/limitations.md)
- **English (`docs/en/`):** [README](docs/en/README.md) · [Dataset Provenance](docs/en/dataset_provenance.md) · [Model Card](docs/en/model_card.md) · [Evaluation](docs/en/evaluation.md) · [Reproducibility](docs/en/reproducibility.md) · [Limitations](docs/en/limitations.md)
