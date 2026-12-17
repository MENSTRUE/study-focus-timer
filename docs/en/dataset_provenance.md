# Dataset Provenance & Audit

## 1. Data Sources & Upstream Link Status
- **Kaggle Package:** `/kaggle/input/datasets/loliwibu/day-63-dataset/day63_study_focus_timer` (`loliwibu/day-63-dataset`).
- **Primary Source (`student_engagement_frames`):** `1,124` labeled images across 3 classes (`disengaged`: `387`, `highly_engaged`: `348`, `moderately_engaged`: `389`).
- **Auxiliary Audited Sources (`reports/auxiliary_sources_audit.json`):** `student_engagement_multimodal` (`2,120` images, `2` tabular/json files) and `webcam_presence_headpose` (`11,379` images, `3` tabular/json files) — audited only, not used for primary image model training.
- **External Upstream URL Status:** **Not yet publicly verified** (original upstream URLs outside the Kaggle package are not recorded in local audit reports). No `datasets/` folder is stored in Git.

## 2. Licensing & Privacy
- **Upstream License:** **Not yet formally verified**. Verify licensing terms prior to commercial use.
- **Application Privacy:** Frames are processed transiently in RAM and never written to disk.
