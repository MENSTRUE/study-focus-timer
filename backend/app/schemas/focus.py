from typing import Dict, List
from pydantic import BaseModel


class LatencyBreakdown(BaseModel):
    preprocess_ms: float
    inference_ms: float
    postprocess_ms: float
    total_ms: float


class FocusLogEntry(BaseModel):
    id: str
    timestamp: str
    source: str
    predicted_state: str
    confidence: float
    focus_score: int
    raw_focus_score: int
    person_detected: bool
    latency_ms: float


class AnalyzeResponse(BaseModel):
    id: str
    timestamp: str
    source: str
    predicted_state: str
    confidence: float
    focus_score: int
    raw_focus_score: int
    person_detected: bool
    presence_gate_enabled: bool
    probabilities: Dict[str, float]
    recommendation: str
    frames_stored: bool = False
    latency: LatencyBreakdown
    session_logs: List[FocusLogEntry]


class HealthResponse(BaseModel):
    status: str
    model_loaded: bool
    model_path: str
    architecture: str
    classes: List[str]
    frames_stored: bool = False
