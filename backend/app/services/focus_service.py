import csv
import io
import json
import uuid
from datetime import datetime
from typing import Dict, List

from app.core.config import METADATA_PATH, PER_CLASS_PATH, TEST_METRICS_PATH, VAL_COMPARISON_PATH


class FocusSessionService:
    def __init__(self) -> None:
        self._logs: List[Dict] = []

    def record(self, source: str, predicted_state: str, confidence: float, focus_score: int, latency_ms: float) -> Dict:
        entry = dict(
            id=str(uuid.uuid4())[:8],
            timestamp=datetime.now().strftime("%H:%M:%S"),
            source=source,
            predicted_state=predicted_state,
            confidence=confidence,
            focus_score=focus_score,
            latency_ms=latency_ms,
        )
        self._logs.append(entry)
        self._logs = self._logs[-60:]
        return entry

    def get_logs(self) -> List[Dict]:
        return list(self._logs)

    def clear(self) -> None:
        self._logs.clear()

    def export_csv(self) -> str:
        buf = io.StringIO()
        writer = csv.DictWriter(
            buf,
            fieldnames=["id", "timestamp", "source", "predicted_state", "confidence", "focus_score", "latency_ms"],
        )
        writer.writeheader()
        for row in self._logs:
            writer.writerow(row)
        return buf.getvalue()

    @staticmethod
    def _parse_csv(path) -> List[Dict]:
        if not path.exists():
            return []
        return list(csv.DictReader(io.StringIO(path.read_text(encoding="utf-8"))))

    @classmethod
    def get_benchmark_reports(cls) -> Dict:
        meta = json.loads(METADATA_PATH.read_text(encoding="utf-8")) if METADATA_PATH.exists() else {}
        test_m = json.loads(TEST_METRICS_PATH.read_text(encoding="utf-8")) if TEST_METRICS_PATH.exists() else {}
        val_models = [
            dict(
                model=r["model"],
                is_neural=str(r.get("is_neural", "")).lower() == "true",
                macro_f1=round(float(r["macro_f1"]), 4),
                balanced_acc=round(float(r["balanced_acc"]), 4),
                accuracy=round(float(r["accuracy"]), 4),
            )
            for r in cls._parse_csv(VAL_COMPARISON_PATH)
        ]
        per_class = cls._parse_csv(PER_CLASS_PATH)
        return dict(metadata=meta, test_metrics=test_m, validation_models=val_models, per_class=per_class)


focus_service = FocusSessionService()
