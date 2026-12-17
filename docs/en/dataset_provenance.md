# Dataset Provenance & Audit

## 1. Kaggle Bundle & Data Sources
- **Kaggle Bundle:** [`loliwibu/day-63-dataset`](https://www.kaggle.com/datasets/loliwibu/day-63-dataset) (`/kaggle/input/datasets/loliwibu/day-63-dataset/day63_study_focus_timer`).
- **Primary Source (`student_engagement_frames`):** `1,124` labeled images across 3 classes (`disengaged`: `387`, `highly_engaged`: `348`, `moderately_engaged`: `389`).
- **Auxiliary Audited Sources (`reports/auxiliary_sources_audit.json`):** `student_engagement_multimodal` (`2,120` images, `2` tabular/json files) and `webcam_presence_headpose` (`11,379` images, `3` tabular/json files) — audited only, not used for primary image training.

## 2. Upstream Link Status & Related Public Candidates
- **Exact Upstream URL:** Not recorded in local audit files and not confirmed as an exact public match for those three folder names.
- **Related Public Dataset Candidates (Verify Schema Match Manually):**
  - Engagement frames: [`7abushahla/Student-Engagement` (GitHub)](https://github.com/7abushahla/Student-Engagement)
  - Multimodal student engagement: [`colabsss/student-engagement-multimodal-dataset` (Kaggle)](https://www.kaggle.com/datasets/colabsss/student-engagement-multimodal-dataset)
  - Head pose / presence: [`ETHZurich/biwi_kinect_head_pose` (Hugging Face)](https://huggingface.co/datasets/ETHZurich/biwi_kinect_head_pose)
- **Upstream License:** **Not yet formally verified**. Verify before commercial use.
