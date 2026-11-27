"use client";

import { useEffect, useState } from "react";
import {
  AlertTriangle, Users, CheckCircle, Clock, Database, FileText, ChevronRight, Zap, Shield, Globe2
} from "lucide-react";
import Navbar from "@/components/Navbar";
import SOSModal from "@/components/SOSModal";
import OTPModal from "@/components/OTPModal";
import CameraVerificationModal from "@/components/CameraVerificationModal";
import MissingPersonForm from "@/components/MissingPersonForm";
import ReportCardModal from "@/components/ReportCardModal";
import SearchPanel from "@/components/SearchPanel";
import { useLanguage } from "@/context/LanguageContext";

type ModalStep = "none" | "otp" | "camera" | "form" | "report";

export default function HomePage() {
  const { t } = useLanguage();
  const [stats, setStats] = useState({ activeCases: 0, solvedCases: 0, pendingCases: 0, totalCases: 0 });
  const [modal, setModal] = useState<ModalStep>("none");
  const [sosOpen, setSosOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchStatus, setSearchStatus] = useState("");
  const [sessionToken, setSessionToken] = useState("");
  const [reporterMobile, setReporterMobile] = useState("");
  const [reporterPhotoProof, setReporterPhotoProof] = useState<string>("");
  const [reporterVerificationQuality, setReporterVerificationQuality] = useState<any>(null);
  const [completedCase, setCompletedCase] = useState<any>(null);

  useEffect(() => {
    fetch("/api/stats")
      .then((r) => r.json())
      .then((d) => { if (d.success) setStats(d.data); })
      .catch(() => {});
  }, []);

  const handleReportClick = () => setModal("otp");
  const handleOtpVerified = (token: string, mobile: string) => {
    setSessionToken(token);
    setReporterMobile(mobile);
    setModal("camera");
  };
  const handleCameraConfirm = (photo: string, quality: any) => {
    setReporterPhotoProof(photo);
    setReporterVerificationQuality(quality);
    setModal("form");
  };
  const handleFormSuccess = (caseData: any) => {
    setCompletedCase(caseData);
    setModal("report");
    // Refresh stats
    fetch("/api/stats").then((r) => r.json()).then((d) => { if (d.success) setStats(d.data); }).catch(() => {});
  };
  const closeAllModals = () => {
    setModal("none");
    setSearchOpen(false);
  };

  const openSearch = (status = "") => {
    setSearchStatus(status);
    setSearchOpen(true);
  };

  const statCards = [
    {
      label: t.stats.activeCases,
      value: stats.activeCases,
      icon: AlertTriangle,
      color: "cyber-emergency",
      status: "ACTIVE",
      gradient: "from-red-900/20 to-red-800/10",
      border: "border-cyber-emergency/30",
    },
    {
      label: t.stats.solvedCases,
      value: stats.solvedCases,
      icon: CheckCircle,
      color: "cyber-success",
      status: "SOLVED",
      gradient: "from-green-900/20 to-green-800/10",
      border: "border-cyber-success/30",
    },
    {
      label: t.stats.pendingCases,
      value: stats.pendingCases,
      icon: Clock,
      color: "cyber-warning",
      status: "PENDING",
      gradient: "from-yellow-900/20 to-yellow-800/10",
      border: "border-cyber-warning/30",
    },
    {
      label: t.stats.totalCases,
      value: stats.totalCases,
      icon: Database,
      color: "cyber-secondary",
      status: "ALL",
      gradient: "from-blue-900/20 to-blue-800/10",
      border: "border-cyber-secondary/30",
    },
  ];

  return (
    <div className="min-h-screen dark:bg-cyber-bg bg-light-bg">
      <Navbar onReportClick={handleReportClick} onSOSClick={() => setSosOpen(true)} />

      {/* Hero Section */}
      <section className="relative pt-16 overflow-hidden">
        {/* Background Decoration */}
        <div className="absolute inset-0 dark:bg-gradient-to-br dark:from-cyber-bg dark:via-cyber-surface dark:to-cyber-bg bg-gradient-to-br from-blue-50 via-white to-cyan-50 pointer-events-none" />
        <div className="absolute top-20 left-1/4 w-96 h-96 rounded-full bg-cyber-primary/5 blur-3xl pointer-events-none" />
        <div className="absolute top-40 right-1/4 w-72 h-72 rounded-full bg-cyber-secondary/5 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 dark:bg-cyber-card bg-blue-50 border dark:border-cyber-primary/30 border-blue-200 rounded-full px-4 py-1.5 mb-6">
              <Shield size={12} className="dark:text-cyber-primary text-light-primary" />
              <span className="text-xs font-semibold dark:text-cyber-primary text-light-primary">{t.badge}</span>
            </div>

            {/* Hero Title */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black dark:text-cyber-text text-light-text leading-tight mb-6">
              <span className="dark:text-cyber-primary text-light-primary">HELP FIND SOMEONE.</span>
              <br />
              EVERY SECOND MATTERS.
            </h1>

            <p className="text-base sm:text-lg dark:text-cyber-muted text-light-muted max-w-2xl mx-auto leading-relaxed mb-8">
              {t.hero.subtitle}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={handleReportClick}
                className="group w-full sm:w-auto flex items-center justify-center gap-3 bg-gradient-to-r from-cyber-primary to-cyber-secondary text-black font-black px-8 py-4 rounded-xl shadow-neon hover:opacity-95 hover:shadow-lg transition-all text-sm uppercase tracking-wide"
              >
                <FileText size={18} />
                {t.hero.reportBtn}
                <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => openSearch()}
                className="w-full sm:w-auto flex items-center justify-center gap-3 dark:bg-cyber-card bg-white border dark:border-cyber-cardBorder border-gray-300 dark:text-cyber-text text-light-text font-bold px-8 py-4 rounded-xl hover:dark:border-cyber-primary hover:border-light-primary transition-all text-sm uppercase tracking-wide"
              >
                <Globe2 size={18} />
                {t.hero.searchBtn}
              </button>
            </div>

            {/* Tagline */}
            <p className="mt-8 text-sm dark:text-cyber-muted text-light-muted italic">
              "{t.tagline}"
            </p>
          </div>

          {/* Quick Feature Pills */}
          <div className="flex flex-wrap justify-center gap-3 mt-10">
            {[
              { icon: Zap, label: "Gemini AI-Powered Analysis" },
              { icon: Globe2, label: "India-Wide Coverage" },
              { icon: Shield, label: "Mobile OTP Verified" },
              { icon: Users, label: "Public Sighting Reports" },
            ].map((f) => (
              <div
                key={f.label}
                className="flex items-center gap-2 dark:bg-cyber-card bg-white border dark:border-cyber-cardBorder border-gray-200 rounded-full px-3 py-1.5 text-xs dark:text-cyber-muted text-light-muted"
              >
                <f.icon size={12} className="dark:text-cyber-primary text-light-primary" />
                {f.label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((s) => (
            <button
              key={s.label}
              onClick={() => openSearch(s.status === "ALL" ? "" : s.status)}
              className={`group dark:bg-gradient-to-br dark:${s.gradient} bg-white border dark:${s.border} border-gray-200 rounded-xl p-5 text-left card-hover transition-all hover:shadow-md w-full`}
            >
              <div className="flex items-start justify-between mb-3">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ background: "rgba(0,212,255,0.1)" }}
                >
                  <s.icon size={20} className={`text-${s.color}`} />
                </div>
                <ChevronRight size={14} className="dark:text-cyber-muted text-light-muted group-hover:dark:text-cyber-primary group-hover:text-light-primary transition-colors mt-1" />
              </div>
              <div className={`text-3xl font-black text-${s.color} mb-1 pulse-soft`}>
                {s.value.toLocaleString("en-IN")}
              </div>
              <div className="text-xs font-semibold dark:text-cyber-muted text-light-muted uppercase tracking-wide">
                {s.label}
              </div>
              <div className="text-[10px] dark:text-cyber-muted/50 text-gray-400 mt-1 group-hover:dark:text-cyber-muted group-hover:text-light-muted transition-colors">
                {t.stats.viewAll}
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Search Results Panel */}
      {searchOpen && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="dark:bg-cyber-card bg-white border dark:border-cyber-cardBorder border-gray-200 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-black dark:text-cyber-text text-light-text text-lg">
                {t.search.title}
              </h2>
              <button
                onClick={() => setSearchOpen(false)}
                className="text-xs dark:text-cyber-muted text-light-muted hover:dark:text-cyber-emergency hover:text-cyber-emergency"
              >
                ✕ Close
              </button>
            </div>
            <SearchPanel initialStatus={searchStatus} />
          </div>
        </section>
      )}

      {/* How It Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-black dark:text-cyber-text text-light-text">How Smart Missing Diary Works</h2>
          <p className="text-sm dark:text-cyber-muted text-light-muted mt-2">Three simple steps to report and track a missing person</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              step: "01",
              title: "Verify & Report",
              desc: "Complete mobile OTP verification, identity evidence capture, and submit the AI-guided missing person diary form.",
              icon: Shield,
              color: "cyber-primary",
            },
            {
              step: "02",
              title: "AI Alert Generation",
              desc: "Gemini AI standardizes all submitted information, generates a professional missing person report card and distributes verified alerts.",
              icon: Zap,
              color: "cyber-warning",
            },
            {
              step: "03",
              title: "Public Sighting & Tracking",
              desc: "Citizens submit sightings via unique public report URLs. AI analyzes each sighting's consistency with the original profile.",
              icon: Users,
              color: "cyber-success",
            },
          ].map((s) => (
            <div key={s.step} className="dark:bg-cyber-card bg-white border dark:border-cyber-cardBorder border-gray-200 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-cyber-primary/10 flex items-center justify-center">
                  <s.icon size={20} className={`text-${s.color}`} />
                </div>
                <span className={`text-sm font-black text-${s.color} opacity-50`}>{s.step}</span>
              </div>
              <h3 className="font-black dark:text-cyber-text text-light-text mb-2">{s.title}</h3>
              <p className="text-sm dark:text-cyber-muted text-light-muted leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Legal Notice Footer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 safe-bottom">
        <div className="dark:bg-cyber-card bg-gray-50 border dark:border-cyber-cardBorder border-gray-200 rounded-xl p-5 text-center">
          <p className="text-xs dark:text-cyber-muted text-light-muted leading-relaxed max-w-3xl mx-auto">
            ⚖️ {t.legalNotice}
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-4 text-xs dark:text-cyber-muted/50 text-gray-400">
            <span>© 2026 Smart Missing Diary</span>
            <span>·</span>
            <span>AI-Assisted · Not an official government service</span>
            <span>·</span>
            <span>Built for national public good</span>
          </div>
        </div>
      </footer>

      {/* SOS Modal */}
      {sosOpen && <SOSModal onClose={() => setSosOpen(false)} t={t} />}

      {/* OTP Modal */}
      {modal === "otp" && (
        <OTPModal
          onClose={closeAllModals}
          onVerified={handleOtpVerified}
        />
      )}

      {/* Camera Verification */}
      {modal === "camera" && (
        <CameraVerificationModal
          onClose={closeAllModals}
          onConfirm={handleCameraConfirm}
        />
      )}

      {/* Missing Person Form */}
      {modal === "form" && (
        <MissingPersonForm
          sessionToken={sessionToken}
          reporterMobile={reporterMobile}
          reporterPhotoProof={reporterPhotoProof}
          reporterVerificationQuality={reporterVerificationQuality}
          onClose={closeAllModals}
          onSuccess={handleFormSuccess}
        />
      )}

      {/* Report Card */}
      {modal === "report" && completedCase && (
        <ReportCardModal
          caseData={completedCase}
          onClose={closeAllModals}
        />
      )}
    </div>
  );
}
