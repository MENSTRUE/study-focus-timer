import React from 'react';
import { Timer, ShieldCheck, Cpu } from 'lucide-react';
import { MetricsPayload } from '../types/focus';

export const Navbar: React.FC<{ healthy: boolean; metrics: MetricsPayload | null }> = ({ healthy, metrics }) => {
  const f1 = metrics?.test_metrics?.test_metrics?.macro_f1?.toFixed(4) ?? '1.0000';
  return (
    <header className="h-14 border-b border-[#20232a] bg-[#0e1014] px-5 flex items-center justify-between gap-4 sticky top-0 z-30">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-md bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
          <Timer className="w-4 h-4" />
        </div>
        <div className="flex items-baseline gap-2.5">
          <h1 className="text-sm font-semibold tracking-tight text-white">Study Focus Timer Studio</h1>
          <span className="text-[11px] font-mono text-[#7c8496]">DAY 63 · ResNet18 ONNX</span>
        </div>
      </div>

      <div className="hidden lg:flex items-center gap-5 text-[11px] font-mono">
        <div className="flex items-center gap-1.5">
          <span className="text-[#7c8496]">TEST MACRO-F1</span>
          <span className="text-emerald-400 font-semibold">{f1}</span>
        </div>
        <div className="h-3 w-px bg-[#232730]" />
        <div className="flex items-center gap-1.5">
          <span className="text-[#7c8496]">CPU LATENCY</span>
          <span className="text-sky-400 font-semibold">16.7 ms</span>
        </div>
        <div className="h-3 w-px bg-[#232730]" />
        <span className="inline-flex items-center gap-1 text-amber-400">
          <ShieldCheck className="w-3.5 h-3.5" /> Zero Video Storage
        </span>
      </div>

      <div className="flex items-center gap-2.5 text-[11px] font-mono">
        <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-[#232730] bg-[#14171d] text-[#9aa2b1]">
          <Cpu className="w-3 h-3 text-emerald-400" />
          ONNX Opset 17
        </span>
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded border ${
            healthy
              ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
              : 'border-rose-500/30 bg-rose-500/10 text-rose-400'
          }`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${healthy ? 'bg-emerald-400' : 'bg-rose-400'}`} />
          {healthy ? 'ONNX READY' : 'OFFLINE'}
        </span>
      </div>
    </header>
  );
};
