# Models
- `study_focus_timer.onnx`: Champion `resnet18` exported to ONNX opset 17 (`input: image [batch, 3, 224, 224]`, `output: logits [batch, 3]`, `diff = 1.91e-06`, `16.7 ms` CPU).
- `resnet18.pt` & `mobilenet_v3_small.pt`: PyTorch state dicts.
- `model_metadata.json`: Class list, ImageNet normalization, and ONNX validation record.
