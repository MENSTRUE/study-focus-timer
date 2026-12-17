import { AnalyzeOptions, AnalyzeResponse, FocusLogEntry, MetricsPayload } from '../types/focus';

export async function checkHealth() {
  const res = await fetch('/api/health');
  if (!res.ok) throw new Error('Backend offline');
  return res.json();
}

export async function fetchMetrics(): Promise<MetricsPayload> {
  const res = await fetch('/api/metrics');
  if (!res.ok) throw new Error('Failed to load metrics');
  return res.json();
}

export async function fetchLogs(): Promise<FocusLogEntry[]> {
  const res = await fetch('/api/session/logs');
  if (!res.ok) return [];
  const data = await res.json();
  return data.logs || [];
}

export async function clearLogs() {
  await fetch('/api/session/logs', { method: 'DELETE' });
}

export async function analyzeFrame(
  file: Blob | File,
  source: 'upload' | 'webcam',
  options: AnalyzeOptions
): Promise<AnalyzeResponse> {
  const fd = new FormData();
  fd.append('file', file, source === 'webcam' ? 'webcam_frame.jpg' : (file as File).name || 'frame.jpg');
  fd.append('source', source);
  fd.append('presence_gate', String(options.presenceGate));
  fd.append('presence_sensitivity', String(options.presenceSensitivity));
  fd.append('confidence_threshold', String(options.confidenceThreshold));
  fd.append('smoothing_window', String(options.smoothingWindow));

  const res = await fetch('/api/analyze', { method: 'POST', body: fd });
  const data = await res.json();
  if (!res.ok) throw new Error(data.detail || 'Inference failed');
  return data;
}
