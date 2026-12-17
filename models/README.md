# Models — Model Registry & Inference Contract

| File | Format | Role | Notes |
|---|---|---|---|
| `study_focus_timer.onnx` | ONNX Opset 17 | Primary CPU inference model (`resnet18`, `diff = 1.91e-06`, `16.7 ms` CPU) | Check SHA-256 against `reports/artifact_manifest.json` |
| `resnet18.pt` | PyTorch `state_dict` | Champion `ResNet18` checkpoint | Check SHA-256 against `reports/artifact_manifest.json` |
| `mobilenet_v3_small.pt` | PyTorch `state_dict` | Neural comparator checkpoint | Check SHA-256 against `reports/artifact_manifest.json` |
| `model_metadata.json` | JSON | Classes (`disengaged`, `highly_engaged`, `moderately_engaged`), ImageNet norm, and ONNX validation record | Check SHA-256 against `reports/artifact_manifest.json` |
