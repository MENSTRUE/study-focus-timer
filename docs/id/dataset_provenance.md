# Asal-Usul & Audit Dataset (`Dataset Provenance`)

## 1. Paket Kaggle & Sumber Data
- **Paket Kaggle:** [`loliwibu/day-63-dataset`](https://www.kaggle.com/datasets/loliwibu/day-63-dataset) (`/kaggle/input/datasets/loliwibu/day-63-dataset/day63_study_focus_timer`).
- **Sumber Utama (`student_engagement_frames`):** `1.124` gambar berlabel lintas 3 kelas (`disengaged`: `387`, `highly_engaged`: `348`, `moderately_engaged`: `389`).
- **Sumber Tambahan Diaudit (`reports/auxiliary_sources_audit.json`):** `student_engagement_multimodal` (`2.120` gambar, `2` berkas tabular/json) dan `webcam_presence_headpose` (`11.379` gambar, `3` berkas tabular/json) — hanya diaudit, tidak digunakan untuk pelatihan model gambar utama.

## 2. Status Tautan Sumber Hulu Asli & Kandidat Terkait
- **URL Sumber Hulu Persis:** Tidak tercatat dalam berkas audit lokal dan tidak terindeks secara pasti sebagai URL identik untuk ketiga nama folder tersebut.
- **Kandidat Dataset Publik Terkait (Perlu Diverifikasi Kecocokannya):**
  - Engagement frame/video: [`7abushahla/Student-Engagement` (GitHub)](https://github.com/7abushahla/Student-Engagement)
  - Student engagement multimodal: [`colabsss/student-engagement-multimodal-dataset` (Kaggle)](https://www.kaggle.com/datasets/colabsss/student-engagement-multimodal-dataset)
  - Head pose / presence: [`ETHZurich/biwi_kinect_head_pose` (Hugging Face)](https://huggingface.co/datasets/ETHZurich/biwi_kinect_head_pose)
- **Lisensi Dataset Hulu:** **Belum terverifikasi secara formal** (*Not yet verified*). Periksa sebelum penggunaan komersial.
