import React from 'react';
import { Activity, Eye } from 'lucide-react';
import { AnalyzeResponse, FocusLogEntry } from '../types/focus';

interface Props {
  videoRef: React.RefObject<HTMLVideoElement>;
  webcamActive: boolean;
  previewUrl: string | null;
  result: AnalyzeResponse | null;
  logs: FocusLogEntry[];
  error: string | null;
  loading: boolean;
}

const stateBadge = (state?: string) => {
  if (state === 'away') return 'border-amber-500/40 bg-amber-500/15 text-amber-300';
  if (state === 'uncertain') return 'border-yellow-500/40 bg-yellow-500/15 text-yellow-200';
  if (state === 'highly_engaged') return 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300';
  if (state === 'moderately_engaged') return 'border-sky-500/40 bg-sky-500/15 text-sky-300';
  if (state === 'disengaged') return 'border-rose-500/40 bg-rose-500/15 text-rose-300';
  return 'border-[#2a2f3a] bg-[#14171d] text-[#9aa2b1]';
};

export const FocusViewport: React.FC<Props> = ({
  videoRef,
  webcamActive,
  previewUrl,
  result,
  logs,
  error,
  loading,
}) => {
  const w = 520;
  const h = 110;
  const pad = 10;
  const pts = logs.map((l, idx) => {
    const x = pad + (idx / Math.max(logs.length - 1, 1)) * (w - pad * 2);
    const y = h - pad - (l.focus_score / 100) * (h - pad * 2);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  return (
    <section className="flex-1 flex flex-col min-w-0 bg-[#0b0c0e] p-5 gap-4 overflow-y-auto studio-grid-bg">
      {error && (
        <div className="px-3 py-2 rounded border border-rose-500/30 bg-rose-500/10 text-rose-300 text-xs font-mono">
          {error}
        </div>
      )}

      <div className="rounded-xl border border-[#20232a] bg-[#0e1014] overflow-hidden">
        <div className="px-4 py-2.5 border-b border-[#20232a] flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#9aa2b1] inline-flex items-center gap-1.5">
            <Eye className="w-3.5 h-3.5 text-emerald-400" /> Visual Engagement Viewport
          </span>
          {result && (
            <span className={`px-2.5 py-0.5 rounded border text-[11px] font-mono font-semibold ${stateBadge(result.predicted_state)}`}>
              {result.predicted_state === 'away'
                ? 'AWAY · NO PERSON (0%)'
                : `${result.predicted_state.replace('_', ' ').toUpperCase()} · ${(result.confidence * 100).toFixed(1)}%`}
            </span>
          )}
        </div>

        <div className="relative bg-black min-h-[300px] flex items-center justify-center">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className={`max-h-[360px] w-full object-contain ${webcamActive ? 'block' : 'hidden'}`}
          />
          {!webcamActive && previewUrl && (
            <img src={previewUrl} alt="Study frame" className="max-h-[360px] w-full object-contain" />
          )}
          {!webcamActive && !previewUrl && (
            <p className="text-xs font-mono text-[#687082] px-6 text-center">
              Enable Local Webcam or upload a study frame on the left to classify engagement state via ONNX CPU.
            </p>
          )}
          {loading && (
            <div className="absolute top-3 right-3 px-2.5 py-1 rounded bg-black/80 border border-emerald-500/40 text-[10px] font-mono text-emerald-400">
              INFERENCING...
            </div>
          )}
        </div>

        {result && (
          <div className="p-4 border-t border-[#20232a] space-y-3">
            <p className="text-xs text-[#cfd4de]">{result.recommendation}</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {Object.entries(result.probabilities).map(([cls, prob]) => (
                <div key={cls} className="space-y-1">
                  <div className="flex justify-between text-[11px] font-mono">
                    <span className="text-[#9aa2b1]">{cls}</span>
                    <span className="text-white tabular-nums">{(prob * 100).toFixed(1)}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#1a1d24] overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        cls === 'highly_engaged' ? 'bg-emerald-400' : cls === 'moderately_engaged' ? 'bg-sky-400' : 'bg-rose-400'
                      }`}
                      style={{ width: `${Math.round(prob * 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="rounded-xl border border-[#20232a] bg-[#0e1014] p-4 space-y-2.5">
        <div className="flex items-center justify-between text-[11px] font-mono">
          <span className="inline-flex items-center gap-1.5 text-[#9aa2b1] uppercase tracking-wider">
            <Activity className="w-3.5 h-3.5 text-sky-400" /> Session Focus Timeline (0–100)
          </span>
          <span className="text-[#687082]">{logs.length} checks recorded</span>
        </div>
        <div className="bg-[#0b0c0e] border border-[#20232a] rounded-md p-2">
          {logs.length >= 2 ? (
            <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-28 overflow-visible">
              <line x1={pad} y1={h / 2} x2={w - pad} y2={h / 2} stroke="#1f232c" strokeDasharray="4 4" />
              <polyline fill="none" stroke="#10b981" strokeWidth="2" points={pts.join(' ')} />
            </svg>
          ) : (
            <div className="h-24 flex items-center justify-center text-[11px] font-mono text-[#687082]">
              Run at least 2 focus checks to plot your session engagement curve.
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
