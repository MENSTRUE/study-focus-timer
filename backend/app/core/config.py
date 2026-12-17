import os
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parents[3]
MODEL_PATH = Path(os.getenv("MODEL_PATH", ROOT_DIR / "models" / "study_focus_timer.onnx"))
METADATA_PATH = Path(os.getenv("METADATA_PATH", ROOT_DIR / "models" / "model_metadata.json"))
TEST_METRICS_PATH = ROOT_DIR / "reports" / "test_metrics.json"
VAL_COMPARISON_PATH = ROOT_DIR / "reports" / "validation_comparison.csv"
PER_CLASS_PATH = ROOT_DIR / "reports" / "test_per_class_metrics.csv"

IMG_SIZE = int(os.getenv("IMG_SIZE", "224"))
IMAGENET_MEAN = [0.485, 0.456, 0.406]
IMAGENET_STD = [0.229, 0.224, 0.225]
DEFAULT_CLASSES = ["disengaged", "highly_engaged", "moderately_engaged"]
CORS_ORIGINS = [o.strip() for o in os.getenv("CORS_ORIGINS", "*").split(",") if o.strip()]
