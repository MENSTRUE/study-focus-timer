# Held-Out Evaluation & Error Analysis

- **Held-Out Test (`n = 169`):** Macro-F1 **`1.0000`** (`95% CI: 1.0000–1.0000`), Balanced Accuracy **`1.0000`**, Accuracy **`1.0000`**.
- **Per-Class:** `disengaged` (`58`), `highly_engaged` (`52`), and `moderately_engaged` (`59`) all at `1.0000`.
- **Error Analysis & Domain Shift:** Perfect in-dataset test scores do not eliminate domain shift on out-of-distribution frames (such as stock cafe photos or looking down at a physical book), motivating the presence gate and minimum confidence threshold in the studio UI.
