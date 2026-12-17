import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Navbar } from '../components/Navbar';
import { ControlRail } from '../components/ControlRail';
import { FocusViewport } from '../components/FocusViewport';
import { TelemetryRail } from '../components/TelemetryRail';
import { useFocusStudio } from '../hooks/useFocusStudio';
import { AnalyzeOptions } from '../types/focus';

export const DashboardPage: React.FC = () => {
  const { healthy, loading, error, result, logs, metrics, previewUrl, submitFrame, resetSession } = useFocusStudio();
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [webcamActive, setWebcamActive] = useState(false);
  const [autoCheckSec, setAutoCheckSec] = useState(5);
  const [options, setOptions] = useState<AnalyzeOptions>({
    presenceGate: true,
    presenceSensitivity: 0.55,
    confidenceThreshold: 0.45,
    smoothingWindow: 3,
  });

  const stopWebcam = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setWebcamActive(false);
  }, []);

  const toggleWebcam = async () => {
    if (webcamActive) {
      stopWebcam();
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480 } });
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
      setWebcamActive(true);
    } catch {
      alert('Unable to access local webcam. Check browser permissions or upload a study frame instead.');
    }
  };

  const captureFromWebcam = useCallback(() => {
    const video = videoRef.current;
    if (!video || !webcamActive || video.videoWidth === 0) return;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(video, 0, 0);
    canvas.toBlob((blob) => {
      if (blob) submitFrame(blob, 'webcam', options);
    }, 'image/jpeg', 0.85);
  }, [webcamActive, submitFrame, options]);

  useEffect(() => {
    if (!webcamActive || autoCheckSec <= 0) return;
    const id = window.setInterval(captureFromWebcam, autoCheckSec * 1000);
    return () => window.clearInterval(id);
  }, [webcamActive, autoCheckSec, captureFromWebcam]);

  useEffect(() => () => stopWebcam(), [stopWebcam]);

  return (
    <div className="min-h-screen flex flex-col bg-[#0b0c0e]">
      <Navbar healthy={healthy} metrics={metrics} />
      <main className="flex-1 flex flex-col lg:flex-row min-h-[calc(100vh-3.5rem)]">
        <ControlRail
          loading={loading}
          webcamActive={webcamActive}
          autoCheckSec={autoCheckSec}
          options={options}
          onOptionsChange={setOptions}
          onAutoCheckChange={setAutoCheckSec}
          onToggleWebcam={toggleWebcam}
          onCaptureNow={captureFromWebcam}
          onUploadFile={(f) => {
            stopWebcam();
            submitFrame(f, 'upload', options);
          }}
        />
        <FocusViewport
          videoRef={videoRef}
          webcamActive={webcamActive}
          previewUrl={previewUrl}
          result={result}
          logs={logs}
          error={error}
          loading={loading}
        />
        <TelemetryRail result={result} logs={logs} metrics={metrics} onReset={resetSession} />
      </main>
    </div>
  );
};
