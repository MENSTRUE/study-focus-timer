import json
import time
from typing import Dict, List, Optional

import numpy as np
import onnxruntime as ort
from PIL import Image

from app.core.config import DEFAULT_CLASSES, IMAGENET_MEAN, IMAGENET_STD, IMG_SIZE, METADATA_PATH, MODEL_PATH


class OnnxFocusClassifier:
    def __init__(self) -> None:
        self._session: Optional[ort.InferenceSession] = None
        self._input_name: str = "image"
        self._classes: List[str] = self._load_classes()
        self._mean = np.array(IMAGENET_MEAN, dtype=np.float32).reshape(3, 1, 1)
        self._std = np.array(IMAGENET_STD, dtype=np.float32).reshape(3, 1, 1)

    @staticmethod
    def _load_classes() -> List[str]:
        if METADATA_PATH.exists():
            try:
                meta = json.loads(METADATA_PATH.read_text(encoding="utf-8"))
                if isinstance(meta.get("classes"), list) and len(meta["classes"]) >= 2:
                    return list(meta["classes"])
            except Exception:
                pass
        return list(DEFAULT_CLASSES)

    @property
    def classes(self) -> List[str]:
        return self._classes

    def is_loaded(self) -> bool:
        return self._session is not None or MODEL_PATH.exists()

    def _get_session(self) -> ort.InferenceSession:
        if self._session is None:
            if not MODEL_PATH.exists():
                raise FileNotFoundError(f"ONNX model not found at {MODEL_PATH}")
            self._session = ort.InferenceSession(str(MODEL_PATH), providers=["CPUExecutionProvider"])
            self._input_name = self._session.get_inputs()[0].name
        return self._session

    @staticmethod
    def _softmax(logits: np.ndarray) -> np.ndarray:
        shifted = logits - np.max(logits)
        exps = np.exp(shifted)
        return exps / np.sum(exps)

    @staticmethod
    def _recommendation(state: str) -> str:
        if state == "highly_engaged":
            return "Deep focus detected. Maintain your current study block."
        if state == "moderately_engaged":
            return "Steady attention. Stay clear of phone or tab distractions."
        return "Distraction or fatigue detected. Take a 2-minute stretch or reset posture."

    def predict(self, pil_im: Image.Image) -> Dict:
        t0 = time.perf_counter()
        sess = self._get_session()

        resized = pil_im.convert("RGB").resize((IMG_SIZE, IMG_SIZE), Image.BILINEAR)
        arr = np.asarray(resized, dtype=np.float32) / 255.0
        chw = arr.transpose(2, 0, 1)
        norm = (chw - self._mean) / self._std
        blob = np.expand_dims(norm, axis=0).astype(np.float32)
        t1 = time.perf_counter()

        logits = sess.run(None, {self._input_name: blob})[0][0]
        t2 = time.perf_counter()

        probs = self._softmax(logits)
        prob_map = {cls_name: round(float(probs[i]), 4) for i, cls_name in enumerate(self._classes)}
        best_idx = int(np.argmax(probs))
        best_state = self._classes[best_idx]
        best_conf = round(float(probs[best_idx]), 4)

        # Weighted engagement score (0..100)
        p_high = prob_map.get("highly_engaged", 0.0)
        p_mod = prob_map.get("moderately_engaged", 0.0)
        focus_score = int(round((p_high * 1.0 + p_mod * 0.60) * 100.0))
        t3 = time.perf_counter()

        return dict(
            predicted_state=best_state,
            confidence=best_conf,
            focus_score=max(0, min(100, focus_score)),
            probabilities=prob_map,
            recommendation=self._recommendation(best_state),
            latency=dict(
                preprocess_ms=round((t1 - t0) * 1000.0, 2),
                inference_ms=round((t2 - t1) * 1000.0, 2),
                postprocess_ms=round((t3 - t2) * 1000.0, 2),
                total_ms=round((t3 - t0) * 1000.0, 2),
            ),
        )


classifier = OnnxFocusClassifier()
