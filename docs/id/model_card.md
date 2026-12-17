# Model Card — Study Focus Timer (`resnet18` ONNX)

- **Arsitektur:** `ResNet18` (`models/study_focus_timer.onnx`, ONNX Opset 17).
- **Input / Output:** `image` `[batch, 3, 224, 224]` `float32` -> `logits` `[batch, 3]` (`disengaged`, `highly_engaged`, `moderately_engaged`).
- **Paritas & Performa:** `max_abs_diff = 1.91e-06`, latensi median CPU `16,7 ms`; Held-Out Test (`n = 169`): Macro-F1 `1,0000` (`95% CI: 1,0000–1,0000`).
- **Keterbatasan:** Bukan alat diagnosis medis/psikologis atau pengawasan wajib; rawan *domain shift* di luar distribusi dataset latih.
