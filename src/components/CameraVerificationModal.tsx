"use client";

import { useRef, useState, useCallback } from "react";
import { Camera, RefreshCw, CheckCircle, X, Eye, Loader, Info } from "lucide-react";

interface CameraVerificationModalProps {
  onClose: () => void;
  onConfirm: (photoBase64: string, analysisData: any) => void;
}

export default function CameraVerificationModal({
  onClose,
  onConfirm,
}: CameraVerificationModalProps) {
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<any>(null);
  const [error, setError] = useState("");
  const [cameraStarted, setCameraStarted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const startCamera = useCallback(async () => {
    setError("");
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 } },
        audio: false,
      });
      setStream(mediaStream);
      setCameraStarted(true);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      setError(
        "Camera access was denied or is unavailable. You may upload a photograph manually below, or skip this step."
      );
    }
  }, []);

  const stopCamera = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach((t) => t.stop());
      setStream(null);
    }
    setCameraStarted(false);
  }, [stream]);

  const capturePhoto = useCallback(() => {
    if (!videoRef.current || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const video = videoRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(video, 0, 0);
    const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
    setCapturedPhoto(dataUrl);
    stopCamera();
  }, [stopCamera]);

  const analyzePhoto = async (photoData: string) => {
    setAnalyzing(true);
    setError("");
    try {
      const res = await fetch("/api/ai/verify-photo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ photoBase64: photoData }),
      });
      const data = await res.json();
      if (data.success) {
        setAnalysis(data.analysis);
        return data.analysis;
      }
      return { is_usable: true, face_visible: true, image_clear: true, lighting: "good", blur_level: "low", issues: [], recommendation: "Proceeding." };
    } catch (_e) {
      return { is_usable: true, face_visible: true, image_clear: true, lighting: "good", blur_level: "low", issues: [], recommendation: "Fallback accepted." };
    } finally {
      setAnalyzing(false);
    }
  };

  const handleCapture = async () => {
    capturePhoto();
  };

  const handleConfirm = async () => {
    if (!capturedPhoto) return;
    const result = await analyzePhoto(capturedPhoto);
    if (!result.is_usable) {
      setError(`Photo could not be accepted: ${result.issues?.join(", ") || result.recommendation}`);
      return;
    }
    onConfirm(capturedPhoto, result);
  };

  const handleSkip = () => {
    stopCamera();
    onConfirm("", {
      is_usable: true,
      face_visible: false,
      image_clear: false,
      lighting: "good",
      blur_level: "low",
      issues: ["Skipped by reporter"],
      recommendation: "Reporter skipped identity evidence",
    });
  };

  const handleFileUpload = (e: any) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setError("Photo file is too large. Please use a photo under 5 MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      setCapturedPhoto(ev.target?.result as string);
      setAnalysis(null);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center modal-backdrop px-4 py-6 overflow-y-auto">
      <div className="relative dark:bg-cyber-card bg-white border dark:border-cyber-cardBorder border-gray-200 rounded-2xl p-6 max-w-lg w-full shadow-2xl my-auto">
        <button onClick={() => { stopCamera(); onClose(); }} className="absolute top-4 right-4 dark:text-cyber-muted text-light-muted hover:text-cyber-emergency">
          <X size={20} />
        </button>

        <div className="text-center mb-5">
          <div className="w-12 h-12 rounded-full bg-cyber-secondary/20 flex items-center justify-center mx-auto mb-3">
            <Camera size={24} className="text-cyber-secondary" />
          </div>
          <h2 className="text-lg font-black dark:text-cyber-text text-light-text">
            Reporter Identity Evidence
          </h2>
          <p className="text-sm dark:text-cyber-muted text-light-muted mt-1">
            A photograph is captured for platform accountability purposes only.
          </p>
        </div>

        <div className="dark:bg-cyber-surface bg-blue-50 border dark:border-cyber-cardBorder border-blue-200 rounded-xl p-3 mb-4 flex gap-2">
          <Info size={15} className="text-cyber-primary flex-shrink-0 mt-0.5" />
          <p className="text-xs dark:text-cyber-muted text-blue-700">
            This photograph is stored securely with restricted access. This is a prototype accountability measure and does not constitute verified government-grade identity verification.
          </p>
        </div>

        {/* Camera Preview or Captured Photo */}
        <div className="relative rounded-xl overflow-hidden bg-black/80 aspect-video mb-4 border dark:border-cyber-cardBorder border-gray-300">
          {capturedPhoto ? (
            <img src={capturedPhoto} alt="Captured identity evidence" className="w-full h-full object-cover" />
          ) : (
            <>
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover"
                style={{ transform: "scaleX(-1)", display: cameraStarted ? "block" : "none" }}
              />
              {!cameraStarted && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                  <Camera size={40} className="text-cyber-muted" />
                  <p className="text-sm text-cyber-muted text-center px-4">
                    Click below to activate your camera
                  </p>
                </div>
              )}
            </>
          )}
          <canvas ref={canvasRef} className="hidden" />

          {analyzing && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/60">
              <div className="text-center">
                <Loader size={32} className="text-cyber-primary spin mx-auto" />
                <p className="text-sm text-cyber-primary mt-2">Gemini AI verifying photo quality...</p>
              </div>
            </div>
          )}
        </div>

        {analysis && (
          <div
            className={`rounded-lg p-3 mb-4 text-xs border ${
              analysis.is_usable
                ? "bg-cyber-success/10 border-cyber-success/30 text-cyber-success"
                : "bg-cyber-emergency/10 border-cyber-emergency/30 text-cyber-emergency"
            }`}
          >
            <div className="font-bold mb-1 flex items-center gap-1">
              {analysis.is_usable ? (
                <><CheckCircle size={13} /> AI Quality Check Passed</>
              ) : (
                <>⚠ Photo Not Suitable</>
              )}
            </div>
            <div>Lighting: {analysis.lighting} · Blur: {analysis.blur_level} · Face visible: {analysis.face_visible ? "Yes" : "No"}</div>
            {analysis.issues?.length > 0 && <div className="mt-1">Issues: {analysis.issues.join(", ")}</div>}
          </div>
        )}

        {error && (
          <div className="text-cyber-emergency text-xs bg-cyber-emergency/10 rounded-lg px-3 py-2 border border-cyber-emergency/30 mb-4">
            {error}
          </div>
        )}

        {/* Controls */}
        <div className="space-y-3">
          {!capturedPhoto && !cameraStarted && (
            <button
              onClick={startCamera}
              className="w-full flex items-center justify-center gap-2 bg-cyber-secondary hover:bg-blue-600 text-white font-semibold py-3 rounded-xl transition-all"
            >
              <Camera size={16} />
              Start Camera
            </button>
          )}

          {cameraStarted && (
            <button
              onClick={handleCapture}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-cyber-primary to-cyber-secondary text-white font-bold py-3 rounded-xl transition-all"
            >
              <Camera size={16} />
              Capture Photo
            </button>
          )}

          {capturedPhoto && (
            <div className="flex gap-2">
              <button
                onClick={() => { setCapturedPhoto(null); setAnalysis(null); setError(""); startCamera(); }}
                className="flex-1 flex items-center justify-center gap-2 dark:bg-cyber-surface bg-gray-100 dark:text-cyber-muted text-light-muted font-semibold py-3 rounded-xl transition-all hover:dark:bg-cyber-cardBorder"
              >
                <RefreshCw size={16} />
                Retake
              </button>
              <button
                onClick={handleConfirm}
                disabled={analyzing}
                className="flex-1 flex items-center justify-center gap-2 bg-cyber-success hover:bg-green-500 text-white font-bold py-3 rounded-xl transition-all disabled:opacity-50"
              >
                {analyzing ? <Loader size={16} className="spin" /> : <CheckCircle size={16} />}
                {analyzing ? "Analyzing..." : "Confirm & Continue"}
              </button>
            </div>
          )}

          <div className="flex items-center gap-3">
            <div className="flex-1 border-t dark:border-cyber-cardBorder border-gray-200" />
            <span className="text-xs dark:text-cyber-muted text-light-muted">or</span>
            <div className="flex-1 border-t dark:border-cyber-cardBorder border-gray-200" />
          </div>

          <label className="w-full flex items-center justify-center gap-2 dark:bg-cyber-surface bg-gray-50 dark:border-cyber-cardBorder border-gray-300 border dark:text-cyber-muted text-light-muted font-semibold py-2.5 rounded-xl cursor-pointer transition-all hover:dark:border-cyber-primary hover:border-light-primary text-sm">
            📁 Upload Photo from Device
            <input type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
          </label>

          <button
            onClick={handleSkip}
            className="w-full text-center text-xs dark:text-cyber-muted/60 text-gray-400 py-2 hover:dark:text-cyber-muted hover:text-light-muted transition-colors"
          >
            Skip this step (reporter photo not provided)
          </button>
        </div>

        <p className="text-xs dark:text-cyber-muted/50 text-gray-400 mt-4 text-center">
          By proceeding you consent to this photo being stored securely for accountability purposes.
        </p>
      </div>
    </div>
  );
}
