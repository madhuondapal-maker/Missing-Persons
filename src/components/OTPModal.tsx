"use client";

import { useState, useEffect, useRef } from "react";
import { Phone, X, RefreshCw, Shield, CheckCircle, Loader } from "lucide-react";

interface OTPModalProps {
  onClose: () => void;
  onVerified: (sessionToken: string, mobile: string) => void;
}

export default function OTPModal({ onClose, onVerified }: OTPModalProps) {
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [demoOtp, setDemoOtp] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [resendCooldown, setResendCooldown] = useState(0);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (resendCooldown > 0) {
      timer = setTimeout(() => setResendCooldown((prev) => prev - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [resendCooldown]);

  const handleSendOtp = async () => {
    if (!mobile || mobile.replace(/\D/g, "").length < 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/otp/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobileNumber: `+91${mobile.replace(/\D/g, "")}`, mode: "demo" }),
      });
      const data = await res.json();

      if (data.success) {
        setDemoOtp(data.demoOtp || null);
        setStep("otp");
        setResendCooldown(60);
      } else {
        setError(data.error || "Failed to send OTP. Try again.");
      }
    } catch (_e) {
      setError("Network error. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  const handleOtpInput = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleVerifyOtp = async () => {
    const otpStr = otp.join("");
    if (otpStr.length !== 6) {
      setError("Please enter all 6 digits of your OTP.");
      return;
    }
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/otp/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mobileNumber: `+91${mobile.replace(/\D/g, "")}`,
          otp: otpStr,
        }),
      });
      const data = await res.json();

      if (data.success) {
        onVerified(data.sessionToken, data.verifiedMobile);
      } else {
        setError(data.error || "Invalid OTP. Try again.");
      }
    } catch (_e) {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center modal-backdrop px-4">
      <div className="relative dark:bg-cyber-card bg-white border dark:border-cyber-cardBorder border-gray-200 rounded-2xl p-8 max-w-md w-full shadow-2xl">
        <button onClick={onClose} className="absolute top-4 right-4 dark:text-cyber-muted text-light-muted hover:text-cyber-emergency">
          <X size={20} />
        </button>

        <div className="text-center mb-6">
          <div className="w-14 h-14 rounded-full bg-cyber-primary/20 flex items-center justify-center mx-auto mb-3">
            {step === "phone" ? (
              <Phone size={28} className="text-cyber-primary" />
            ) : (
              <Shield size={28} className="text-cyber-primary" />
            )}
          </div>
          <h2 className="text-xl font-black dark:text-cyber-text text-light-text mb-1">
            {step === "phone" ? "Verify Your Mobile Number" : "Enter Verification Code"}
          </h2>
          <p className="text-sm dark:text-cyber-muted text-light-muted">
            {step === "phone"
              ? "A secure OTP will be sent to your Indian mobile number."
              : `OTP sent to +91 ${mobile}`}
          </p>
        </div>

        {step === "phone" ? (
          <div className="space-y-4">
            <div className="flex gap-2">
              <div className="flex items-center px-3 dark:bg-cyber-surface bg-gray-100 border dark:border-cyber-cardBorder border-gray-300 rounded-lg text-sm dark:text-cyber-muted text-light-muted font-semibold">
                🇮🇳 +91
              </div>
              <input
                type="tel"
                value={mobile}
                onChange={(e) => setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))}
                placeholder="10-digit mobile number"
                className="flex-1 cyber-input rounded-lg px-4 py-3 text-sm dark:text-cyber-text text-light-text placeholder:dark:text-cyber-muted placeholder:text-gray-400 dark:bg-cyber-surface bg-white border dark:border-cyber-cardBorder border-gray-300"
              />
            </div>

            {error && (
              <div className="text-cyber-emergency text-xs bg-cyber-emergency/10 rounded-lg px-3 py-2 border border-cyber-emergency/30">
                {error}
              </div>
            )}

            <button
              onClick={handleSendOtp}
              disabled={loading}
              className="w-full bg-gradient-to-r from-cyber-primary to-cyber-secondary text-white font-bold py-3 rounded-xl transition-all hover:opacity-90 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader size={16} className="spin" />
                  Generating OTP...
                </>
              ) : (
                "SEND OTP"
              )}
            </button>
          </div>
        ) : (
          <div className="space-y-5">
            {demoOtp && (
              <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4 text-center">
                <span className="text-xs text-yellow-400 font-semibold uppercase tracking-wider">
                  DEMO MODE ONLY – Not an SMS
                </span>
                <div className="text-3xl font-black text-yellow-400 tracking-[0.5em] mt-2">
                  {demoOtp}
                </div>
                <span className="text-xs text-yellow-400/70">Use this OTP to continue the demo</span>
              </div>
            )}

            <div className="flex gap-2 justify-center">
              {otp.map((digit, i) => (
                <input
                  key={i}
                  ref={(el) => { otpRefs.current[i] = el; }}
                  type="text"
                  inputMode="numeric"
                  value={digit}
                  onChange={(e) => handleOtpInput(i, e.target.value)}
                  onKeyDown={(e) => handleOtpKeyDown(i, e)}
                  maxLength={1}
                  className="w-11 h-14 text-center text-xl font-bold dark:bg-cyber-surface bg-gray-100 dark:border-cyber-cardBorder border-gray-300 border-2 rounded-xl dark:text-cyber-text text-light-text focus:border-cyber-primary focus:outline-none transition-colors"
                />
              ))}
            </div>

            {error && (
              <div className="text-cyber-emergency text-xs bg-cyber-emergency/10 rounded-lg px-3 py-2 border border-cyber-emergency/30">
                {error}
              </div>
            )}

            <button
              onClick={handleVerifyOtp}
              disabled={loading}
              className="w-full bg-gradient-to-r from-cyber-primary to-cyber-secondary text-white font-bold py-3 rounded-xl transition-all hover:opacity-90 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader size={16} className="spin" />
                  Verifying...
                </>
              ) : (
                <>
                  <CheckCircle size={16} />
                  VERIFY OTP
                </>
              )}
            </button>

            <div className="flex items-center justify-between text-sm">
              <button
                onClick={() => { setStep("phone"); setOtp(["", "", "", "", "", ""]); setDemoOtp(null); setError(""); }}
                className="dark:text-cyber-muted text-light-muted hover:dark:text-cyber-primary hover:text-light-primary"
              >
                ← Change Number
              </button>
              <button
                onClick={handleSendOtp}
                disabled={resendCooldown > 0 || loading}
                className="flex items-center gap-1 dark:text-cyber-muted text-light-muted hover:dark:text-cyber-primary hover:text-light-primary disabled:opacity-40 transition-colors"
              >
                <RefreshCw size={14} />
                {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : "Resend OTP"}
              </button>
            </div>
          </div>
        )}

        <p className="text-xs dark:text-cyber-muted/60 text-gray-400 mt-5 text-center">
          Your number is used only to prevent duplicate reporting and prevent platform misuse.
        </p>
      </div>
    </div>
  );
}
