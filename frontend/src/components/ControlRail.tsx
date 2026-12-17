import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Camera, Upload, CameraOff, SlidersHorizontal } from 'lucide-react';
import { AnalyzeOptions } from '../types/focus';

interface Props {
  loading: boolean;
  webcamActive: boolean;
  autoCheckSec: number;
  options: AnalyzeOptions;
  onOptionsChange: (next: AnalyzeOptions) => void;
  onAutoCheckChange: (sec: number) => void;
  onToggleWebcam: () => void;
  onCaptureNow: () => void;
  onUploadFile: (file: File) => void;
}

export const ControlRail: React.FC<Props> = ({
  loading,
  webcamActive,
  autoCheckSec,
  options,
  onOptionsChange,
  onAutoCheckChange,
  onToggleWebcam,
  onCaptureNow,
  onUploadFile,
}) => {
  const [presetMin, setPresetMin] = useState(25);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const fileRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const selectPreset = (m: number) => {
    setRunning(false);
    setPresetMin(m);
    setSecondsLeft(m * 60);
  };

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');
  const progress = 1 - secondsLeft / Math.max(presetMin * 60, 1);

  return (
    <aside className="w-full lg:w-[300px] shrink-0 border-b lg:border-b-0 lg:border-r border-[#20232a] bg-[#0e1014] p-4 flex flex-col gap-4 overflow-y-auto">
      {/* 1. Pomodoro Timer */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between text-[11px] font-mono text-[#9aa2b1] uppercase tracking-wider">
          <span>1. Pomodoro Engine</span>
          <span className="text-emerald-400">{running ? 'ACTIVE' : 'PAUSED'}</span>
        </div>

        <div className="rounded-xl border border-[#20232a] bg-[#13161c] p-3.5 text-center space-y-2.5">
          <div className="text-4xl font-mono font-bold tracking-wider text-white tabular-nums">
            {mins}:{secs}
          </div>
          <div className="h-1.5 w-full rounded-full bg-[#1d212b] overflow-hidden">
            <div className="h-full bg-emerald-400 transition-all" style={{ width: `${Math.round(progress * 100)}%` }} />
          </div>
          <div className="grid grid-cols-3 gap-1.5 text-[11px] font-mono">
            {[15, 25, 50].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => selectPreset(m)}
                className={`py-1 rounded border transition ${
                  presetMin === m
                    ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
                    : 'border-[#242934] bg-[#0e1014] text-[#8b94a5] hover:text-white'
                }`}
              >
                {m}m
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 bg-emerald-500 hover:bg-emerald-400 text-[#07110d] font-semibold text-xs py-2 rounded-md transition"
            >
              {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
              {running ? 'Pause' : 'Start Focus'}
            </button>
            <button
              type="button"
              onClick={() => selectPreset(presetMin)}
              className="px-3 rounded-md border border-[#242934] bg-[#0e1014] text-[#9aa2b1] hover:text-white"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* 2. Local Webcam Sensor */}
      <div className="space-y-2.5 border-t border-[#20232a] pt-3.5">
        <span className="text-[11px] font-mono text-[#9aa2b1] uppercase tracking-wider block">
          2. Local Webcam Check
        </span>
        <button
          type="button"
          onClick={onToggleWebcam}
          className={`w-full inline-flex items-center justify-center gap-2 py-2 rounded-md border text-xs font-medium transition ${
            webcamActive
              ? 'border-rose-500/40 bg-rose-500/10 text-rose-300 hover:bg-rose-500/20'
              : 'border-sky-500/40 bg-sky-500/10 text-sky-300 hover:bg-sky-500/20'
          }`}
        >
          {webcamActive ? <CameraOff className="w-3.5 h-3.5" /> : <Camera className="w-3.5 h-3.5" />}
          {webcamActive ? 'Stop Local Webcam' : 'Enable Local Webcam'}
        </button>

        {webcamActive && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px] font-mono text-[#8b94a5]">
              <span>Auto-Check</span>
              <select
                value={autoCheckSec}
                onChange={(e) => onAutoCheckChange(Number(e.target.value))}
                className="bg-[#13161c] border border-[#242934] rounded px-2 py-0.5 text-white"
              >
                <option value={0}>Manual</option>
                <option value={3}>Every 3s</option>
                <option value={5}>Every 5s</option>
                <option value={10}>Every 10s</option>
                <option value={30}>Every 30s</option>
              </select>
            </div>
            <button
              type="button"
              disabled={loading}
              onClick={onCaptureNow}
              className="w-full py-1.5 rounded bg-[#1d222c] hover:bg-[#272e3b] border border-[#2f3747] text-xs font-mono text-white disabled:opacity-40"
            >
              {loading ? 'Analyzing...' : 'Check Focus Now'}
            </button>
          </div>
        )}
      </div>

      {/* 3. Flexible Detection Controls */}
      <div className="space-y-3 border-t border-[#20232a] pt-3.5">
        <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#9aa2b1] uppercase tracking-wider">
          <SlidersHorizontal className="w-3.5 h-3.5" />
          3. Flexible Detection Tuning
        </div>

        <label className="flex items-center justify-between text-xs text-[#cfd4de] cursor-pointer">
          <span>Presence Gate (Detect Away)</span>
          <input
            type="checkbox"
            checked={options.presenceGate}
            onChange={(e) => onOptionsChange({ ...options, presenceGate: e.target.checked })}
            className="accent-emerald-400 w-3.5 h-3.5"
          />
        </label>

        {options.presenceGate && (
          <div className="space-y-1">
            <div className="flex justify-between text-[11px] font-mono text-[#7c8496]">
              <span>Face Sensitivity</span>
              <span className="text-white">{Math.round(options.presenceSensitivity * 100)}%</span>
            </div>
            <input
              type="range"
              min={0.1}
              max={1.0}
              step={0.05}
              value={options.presenceSensitivity}
              onChange={(e) => onOptionsChange({ ...options, presenceSensitivity: parseFloat(e.target.value) })}
              className="w-full accent-emerald-400"
            />
          </div>
        )}

        <div className="space-y-1">
          <div className="flex justify-between text-[11px] font-mono text-[#7c8496]">
            <span>Min Confidence</span>
            <span className="text-white">{Math.round(options.confidenceThreshold * 100)}%</span>
          </div>
          <input
            type="range"
            min={0.25}
            max={0.85}
            step={0.05}
            value={options.confidenceThreshold}
            onChange={(e) => onOptionsChange({ ...options, confidenceThreshold: parseFloat(e.target.value) })}
            className="w-full accent-emerald-400"
          />
        </div>

        <div className="flex items-center justify-between text-[11px] font-mono text-[#8b94a5]">
          <span>Temporal Smoothing</span>
          <select
            value={options.smoothingWindow}
            onChange={(e) => onOptionsChange({ ...options, smoothingWindow: Number(e.target.value) })}
            className="bg-[#13161c] border border-[#242934] rounded px-2 py-0.5 text-white"
          >
            <option value={1}>Instant (1)</option>
            <option value={3}>Smooth (3)</option>
            <option value={5}>Stable (5)</option>
          </select>
        </div>
      </div>

      {/* 4. Manual Study Frame Upload */}
      <div className="space-y-2 border-t border-[#20232a] pt-3.5">
        <span className="text-[11px] font-mono text-[#9aa2b1] uppercase tracking-wider block">
          4. Test With Study Frame
        </span>
        <div
          onClick={() => fileRef.current?.click()}
          className="cursor-pointer rounded-lg border border-dashed border-[#2c313d] bg-[#13161c] hover:border-[#404859] p-3 text-center transition"
        >
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) onUploadFile(f);
            }}
          />
          <Upload className="w-4 h-4 mx-auto text-[#7c8496] mb-1" />
          <p className="text-xs text-[#d8dce4]">Upload study frame</p>
        </div>
      </div>
    </aside>
  );
};
