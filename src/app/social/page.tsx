"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import SOSModal from "@/components/SOSModal";
import OTPModal from "@/components/OTPModal";
import CameraVerificationModal from "@/components/CameraVerificationModal";
import MissingPersonForm from "@/components/MissingPersonForm";
import ReportCardModal from "@/components/ReportCardModal";
import { useLanguage } from "@/context/LanguageContext";
import { Share2, MessageCircle, Facebook, Instagram, Send, Globe2, Users, TrendingUp } from "lucide-react";

type ModalStep = "none" | "otp" | "camera" | "form" | "report";

export default function SocialPage() {
  const { t } = useLanguage();
  const [sosOpen, setSosOpen] = useState(false);
  const [modal, setModal] = useState<ModalStep>("none");
  const [sessionToken, setSessionToken] = useState("");
  const [reporterMobile, setReporterMobile] = useState("");
  const [reporterPhotoProof, setReporterPhotoProof] = useState("");
  const [reporterVerificationQuality, setReporterVerificationQuality] = useState<any>(null);
  const [completedCase, setCompletedCase] = useState<any>(null);

  const shareUrl = typeof window !== "undefined" ? window.location.origin : "http://localhost:3000";
  const shareText = encodeURIComponent(`Smart Missing Diary – India's AI-Powered Missing Person Platform. Help reunite families. Visit: ${shareUrl}`);

  return (
    <div className="min-h-screen dark:bg-cyber-bg bg-light-bg">
      <Navbar onReportClick={() => setModal("otp")} onSOSClick={() => setSosOpen(true)} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-10">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 dark:bg-cyber-card bg-blue-50 border dark:border-cyber-primary/30 border-blue-200 rounded-full px-4 py-1.5 mb-4">
            <Share2 size={12} className="dark:text-cyber-primary text-light-primary" />
            <span className="text-xs font-semibold dark:text-cyber-primary text-light-primary">Spread Awareness · Save Lives</span>
          </div>
          <h1 className="text-3xl font-black dark:text-cyber-text text-light-text mb-3">Social Awareness Center</h1>
          <p className="dark:text-cyber-muted text-light-muted max-w-2xl mx-auto">
            Share the platform and specific missing person alerts across your network. Every share increases the chance of a family being reunited.
          </p>
        </div>

        {/* Impact Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { icon: Users, label: "Public Helpers", value: "2.4K+" },
            { icon: TrendingUp, label: "Alert Shares", value: "14K+" },
            { icon: Globe2, label: "States Covered", value: "All India" },
          ].map((s) => (
            <div key={s.label} className="dark:bg-cyber-card bg-white border dark:border-cyber-cardBorder border-gray-200 rounded-xl p-4 text-center">
              <div className="w-9 h-9 rounded-lg bg-cyber-primary/10 flex items-center justify-center mx-auto mb-2">
                <s.icon size={18} className="dark:text-cyber-primary text-light-primary" />
              </div>
              <div className="text-xl font-black dark:text-cyber-primary text-light-primary">{s.value}</div>
              <div className="text-xs dark:text-cyber-muted text-light-muted">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Share Platform */}
        <div className="dark:bg-cyber-card bg-white border dark:border-cyber-cardBorder border-gray-200 rounded-2xl p-6 mb-6">
          <h2 className="font-black dark:text-cyber-text text-light-text mb-4">Share Smart Missing Diary</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href={`https://wa.me/?text=${shareText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 dark:bg-green-900/20 bg-green-50 border dark:border-green-700/30 border-green-200 text-green-600 dark:text-green-400 font-semibold px-4 py-3 rounded-xl hover:dark:bg-green-900/30 hover:bg-green-100 transition-all"
            >
              <MessageCircle size={20} />
              <div>
                <div className="text-sm font-bold">WhatsApp</div>
                <div className="text-xs opacity-70">Share platform awareness</div>
              </div>
            </a>
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 dark:bg-blue-900/30 bg-blue-50 border dark:border-blue-700/30 border-blue-200 text-blue-600 dark:text-blue-400 font-semibold px-4 py-3 rounded-xl hover:dark:bg-blue-900/50 hover:bg-blue-100 transition-all"
            >
              <Facebook size={20} />
              <div>
                <div className="text-sm font-bold">Facebook</div>
                <div className="text-xs opacity-70">Share on your profile</div>
              </div>
            </a>
            <a
              href={`https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent("Help find missing persons across India – Smart Missing Diary")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 dark:bg-sky-900/30 bg-sky-50 border dark:border-sky-700/30 border-sky-200 text-sky-500 dark:text-sky-400 font-semibold px-4 py-3 rounded-xl hover:dark:bg-sky-900/50 hover:bg-sky-100 transition-all"
            >
              <Send size={20} />
              <div>
                <div className="text-sm font-bold">Telegram</div>
                <div className="text-xs opacity-70">Share in groups & channels</div>
              </div>
            </a>
            <button
              onClick={() => {
                if (navigator.share) {
                  navigator.share({ title: "Smart Missing Diary", url: shareUrl }).catch(() => {});
                } else {
                  navigator.clipboard.writeText(shareUrl);
                  alert("Link copied to clipboard!");
                }
              }}
              className="flex items-center gap-3 dark:bg-cyber-surface bg-gray-50 border dark:border-cyber-cardBorder border-gray-200 dark:text-cyber-muted text-light-muted font-semibold px-4 py-3 rounded-xl hover:dark:bg-cyber-card hover:bg-gray-100 transition-all"
            >
              <Share2 size={20} />
              <div>
                <div className="text-sm font-bold">More Options</div>
                <div className="text-xs opacity-70">Native share or copy link</div>
              </div>
            </button>
          </div>
        </div>

        {/* Important Notes */}
        <div className="dark:bg-cyber-card bg-white border dark:border-cyber-cardBorder border-gray-200 rounded-2xl p-6">
          <h2 className="font-black dark:text-cyber-text text-light-text mb-4">Important Guidelines for Public Sharers</h2>
          <ul className="space-y-3">
            {[
              "Share only the official Smart Missing Diary report link to prevent misinformation.",
              "Do not alter or add unverified information to any missing person alert.",
              "If you personally encounter a missing person, do not intervene directly. Contact 112 or the authorized family contact.",
              "Sharing unverified content on social media can misdirect search efforts and cause distress to families.",
              "Respect the privacy of the missing person's family. Do not publicly share private guardian details.",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm dark:text-cyber-muted text-light-muted leading-relaxed">
                <span className="w-5 h-5 rounded-full bg-cyber-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5 text-[10px] font-black dark:text-cyber-primary text-light-primary">
                  {i + 1}
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {sosOpen && <SOSModal onClose={() => setSosOpen(false)} t={t} />}
      {modal === "otp" && (
        <OTPModal
          onClose={() => setModal("none")}
          onVerified={(token, mobile) => { setSessionToken(token); setReporterMobile(mobile); setModal("camera"); }}
        />
      )}
      {modal === "camera" && (
        <CameraVerificationModal
          onClose={() => setModal("none")}
          onConfirm={(photo, quality) => { setReporterPhotoProof(photo); setReporterVerificationQuality(quality); setModal("form"); }}
        />
      )}
      {modal === "form" && (
        <MissingPersonForm
          sessionToken={sessionToken}
          reporterMobile={reporterMobile}
          reporterPhotoProof={reporterPhotoProof}
          reporterVerificationQuality={reporterVerificationQuality}
          onClose={() => setModal("none")}
          onSuccess={(caseData) => { setCompletedCase(caseData); setModal("report"); }}
        />
      )}
      {modal === "report" && completedCase && (
        <ReportCardModal caseData={completedCase} onClose={() => setModal("none")} />
      )}
    </div>
  );
}
