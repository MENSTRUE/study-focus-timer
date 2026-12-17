# Model Card — Study Focus Timer (`resnet18` ONNX)

- **Architecture:** `ResNet18` (`models/study_focus_timer.onnx`, ONNX Opset 17).
- **Input / Output:** `image` `[batch, 3, 224, 224]` `float32` -> `logits` `[batch, 3]` (`disengaged`, `highly_engaged`, `moderately_engaged`).
- **Parity & Performance:** `max_abs_diff = 1.91e-06`, median CPU latency `16.7 ms`; Held-Out Test (`n = 169`): Macro-F1 `1.0000` (`95% CI: 1.0000–1.0000`).
- **Limitations:** Not a clinical/psychological diagnostic or mandatory surveillance tool; subject to domain shift on out-of-distribution inputs.
