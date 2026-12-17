# AGENTS.md — Backend Rules

- Never write uploaded or webcam frames to disk.
- Preserve ONNX input/output contract (`image [batch, 3, 224, 224]` -> `logits [batch, 3]`).
- Run `pytest backend/tests -v` after any modification.
