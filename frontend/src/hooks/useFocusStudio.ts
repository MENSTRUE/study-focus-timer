import { useEffect, useState } from 'react';
import { AnalyzeOptions, AnalyzeResponse, FocusLogEntry, MetricsPayload } from '../types/focus';
import { analyzeFrame, checkHealth, clearLogs, fetchLogs, fetchMetrics } from '../services/api';

export function useFocusStudio() {
  const [healthy, setHealthy] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AnalyzeResponse | null>(null);
  const [logs, setLogs] = useState<FocusLogEntry[]>([]);
  const [metrics, setMetrics] = useState<MetricsPayload | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    checkHealth().then((d) => setHealthy(Boolean(d.model_loaded))).catch(() => setHealthy(false));
    fetchMetrics().then(setMetrics).catch(() => {});
    fetchLogs().then(setLogs).catch(() => {});
  }, []);

  async function submitFrame(file: Blob | File, source: 'upload' | 'webcam', options: AnalyzeOptions) {
    setLoading(true);
    setError(null);
    if (source === 'upload') {
      setPreviewUrl(URL.createObjectURL(file));
    }
    try {
      const data = await analyzeFrame(file, source, options);
      setResult(data);
      setLogs(data.session_logs);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Inference error');
    } finally {
      setLoading(false);
    }
  }

  async function resetSession() {
    await clearLogs();
    setLogs([]);
    setResult(null);
  }

  return { healthy, loading, error, result, logs, metrics, previewUrl, submitFrame, resetSession };
}
