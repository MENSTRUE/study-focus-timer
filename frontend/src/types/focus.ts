export interface LatencyBreakdown {
  preprocess_ms: number;
  inference_ms: number;
  postprocess_ms: number;
  total_ms: number;
}

export interface FocusLogEntry {
  id: string;
  timestamp: string;
  source: string;
  predicted_state: 'highly_engaged' | 'moderately_engaged' | 'disengaged' | 'away' | 'uncertain' | string;
  confidence: number;
  focus_score: number;
  raw_focus_score: number;
  person_detected: boolean;
  latency_ms: number;
}

export interface AnalyzeOptions {
  presenceGate: boolean;
  presenceSensitivity: number;
  confidenceThreshold: number;
  smoothingWindow: number;
}

export interface AnalyzeResponse {
  id: string;
  timestamp: string;
  source: string;
  predicted_state: string;
  confidence: number;
  focus_score: number;
  raw_focus_score: number;
  person_detected: boolean;
  presence_gate_enabled: boolean;
  probabilities: Record<string, number>;
  recommendation: string;
  frames_stored: boolean;
  latency: LatencyBreakdown;
  session_logs: FocusLogEntry[];
}

export interface BenchmarkModelRow {
  model: string;
  is_neural: boolean;
  macro_f1: number;
  balanced_acc: number;
  accuracy: number;
}

export interface MetricsPayload {
  metadata: Record<string, unknown>;
  test_metrics: {
    n_test?: number;
    champion_model?: string;
    test_metrics?: { macro_f1: number; balanced_acc: number; accuracy: number };
  };
  validation_models: BenchmarkModelRow[];
}
