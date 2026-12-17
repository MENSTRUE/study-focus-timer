import React from 'react';
import { Download, Trash2, Clock } from 'lucide-react';
import { AnalyzeResponse, FocusLogEntry, MetricsPayload } from '../types/focus';

interface Props {
  result: AnalyzeResponse | null;
  logs: FocusLogEntry[];
  metrics: MetricsPayload | null;
  onReset: () => void;
}

export const TelemetryRail: React.FC<Props> = ({ result, logs, metrics, onReset }) => {
  const avgFocus = logs.length ? Math.round(logs.reduce((a, b) => a + b.focus_score, 0) / logs.length) : 0;
  const engagedPct = logs.length
    ? Math.round((logs.filter((l) => l.predicted_state !== 'disengaged').length / logs.length) * 100)
    : 0;

  const valRows = metrics?.validation_models ?? [
    { model: 'resnet18', is_neural: true, macro_f1: 1.0, balanced_acc: 1.0, accuracy: 1.0 },
    { model: 'mobilenet_v3_small', is_neural: true, macro_f1: 0.9883, balanced_acc: 0.9886, accuracy: 0.9882 },
    { model: 'classical_hist_logreg', is_neural: false, macro_f1: 0.9829, balanced_acc: 0.9831, accuracy: 0.9822 },
    { model: 'baseline_majority', is_neural: false, macro_f1: 0.1703, balanced_acc: 0.3333, accuracy: 0.3432 },
  ];

  return (
    <aside className="w-full xl:w-[320px] shrink-0 border-t xl:border-t-0 xl:border-l border-[#20232a] bg-[#0e1014] p-4 flex flex-col gap-5 overflow-y-auto">
      <div className="space-y-2.5">
        <span className="text-[11px] font-mono uppercase tracking-wider text-[#9aa2b1]">Session Telemetry</span>
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-md border border-[#20232a] bg-[#13161c] p-2.5">
            <p className="text-[10px] font-mono text-[#7c8496]">AVG FOCUS SCORE</p>
            <p className="text-lg font-mono font-semibold text-emerald-400 tabular-nums">{avgFocus}%</p>
          </div>
          <div className="rounded-md border border-[#20232a] bg-[#13161c] p-2.5">
            <p className="text-[10px] font-mono text-[#7c8496]">ENGAGED RATIO</p>
            <p className="text-lg font-mono font-semibold text-sky-400 tabular-nums">{engagedPct}%</p>
          </div>
        </div>
      </div>

      {result && (
        <div className="space-y-1.5 border-t border-[#20232a] pt-3">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="inline-flex items-center gap-1 text-[#9aa2b1] uppercase">
              <Clock className="w-3.5 h-3.5 text-sky-400" /> CPU Latency
            </span>
            <span className="text-emerald-400 font-semibold">{result.latency.total_ms} ms</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 text-[10px] font-mono text-center">
            <div className="rounded bg-[#13161c] border border-[#20232a] py-1.5">
              <div className="text-[#687082]">PRE</div>
              <div className="text-white">{result.latency.preprocess_ms} ms</div>
            </div>
            <div className="rounded bg-[#13161c] border border-emerald-500/30 py-1.5">
              <div className="text-emerald-400">ONNX</div>
              <div className="text-white">{result.latency.inference_ms} ms</div>
            </div>
            <div className="rounded bg-[#13161c] border border-[#20232a] py-1.5">
              <div className="text-[#687082]">POST</div>
              <div className="text-white">{result.latency.postprocess_ms} ms</div>
            </div>
          </div>
        </div>
      )}

      {/* Validation Benchmark */}
      <div className="space-y-2 border-t border-[#20232a] pt-4">
        <span className="text-[11px] font-mono uppercase tracking-wider text-[#9aa2b1]">Validation Macro-F1 (n=169)</span>
        <div className="space-y-2">
          {valRows.map((r, i) => (
            <div key={r.model} className="space-y-1">
              <div className="flex justify-between text-[11px] font-mono">
                <span className={i === 0 ? 'text-emerald-400 font-semibold' : 'text-[#b5bcc9]'}>{r.model}</span>
                <span className="text-white tabular-nums">{r.macro_f1.toFixed(4)}</span>
              </div>
              <div className="h-1.5 rounded-full bg-[#1a1d24] overflow-hidden">
                <div
                  className={`h-full rounded-full ${i === 0 ? 'bg-emerald-400' : r.is_neural ? 'bg-sky-400' : 'bg-[#525a6a]'}`}
                  style={{ width: `${Math.round(r.macro_f1 * 100)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Anonymous Session Export */}
      <div className="border-t border-[#20232a] pt-4 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#9aa2b1]">Session Log</span>
          <div className="flex gap-1.5">
            <a
              href="/api/session/csv"
              className="inline-flex items-center gap-1 px-2 py-1 rounded bg-[#1a1e26] hover:bg-[#252b36] text-[10px] font-mono text-emerald-400"
            >
              <Download className="w-3 h-3" /> CSV
            </a>
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 px-2 py-1 rounded bg-[#1a1e26] hover:bg-[#252b36] text-[10px] font-mono text-[#9aa2b1]"
            >
              <Trash2 className="w-3 h-3" /> Clear
            </button>
          </div>
        </div>
        <div className="max-h-40 overflow-y-auto space-y-1 text-[11px] font-mono">
          {logs.length === 0 ? (
            <p className="text-[#687082]">No checks yet.</p>
          ) : (
            [...logs].reverse().map((l) => (
              <div key={l.id} className="flex justify-between px-2 py-1 rounded bg-[#13161c] border border-[#1f232c]">
                <span className="text-[#7c8496]">{l.timestamp}</span>
                <span className="text-white">{l.predicted_state}</span>
                <span className="text-emerald-400">{l.focus_score}%</span>
              </div>
            ))
          )}
        </div>
      </div>
    </aside>
  );
};
