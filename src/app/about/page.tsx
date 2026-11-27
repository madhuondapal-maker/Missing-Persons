"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import SOSModal from "@/components/SOSModal";
import { useLanguage } from "@/context/LanguageContext";
import { Shield, Zap, Globe2, Users, FileText, Eye, Award, AlertTriangle } from "lucide-react";

export default function AboutPage() {
  const { t } = useLanguage();
  const [sosOpen, setSosOpen] = useState(false);

  return (
    <div className="min-h-screen dark:bg-cyber-bg bg-light-bg">
      <Navbar onReportClick={() => {}} onSOSClick={() => setSosOpen(true)} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-10 space-y-8">
        {/* Header */}
        <div className="text-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyber-primary to-cyber-secondary flex items-center justify-center mx-auto mb-4 shadow-neon">
            <span className="text-white font-black text-xl">SMD</span>
          </div>
          <h1 className="text-3xl font-black dark:text-cyber-text text-light-text mb-2">About Smart Missing Diary</h1>
          <p className="text-sm dark:text-cyber-muted text-light-muted italic">"{t.tagline}"</p>
        </div>

        {/* Mission */}
        <div className="dark:bg-cyber-card bg-white border dark:border-cyber-cardBorder border-gray-200 rounded-2xl p-6">
          <h2 className="font-black dark:text-cyber-text text-light-text text-lg mb-3">Mission</h2>
          <p className="text-sm dark:text-cyber-muted text-light-muted leading-relaxed">
            Smart Missing Diary is an AI-powered national digital assistance platform built to help families across India document, track and distribute missing person reports in a structured, verifiable and legally responsible manner. The platform leverages Google's Gemini AI to standardize reports, generate public alerts and analyze citizen sightings, dramatically increasing the probability of locating missing individuals through collective awareness.
          </p>
        </div>

        {/* Features */}
        <div className="dark:bg-cyber-card bg-white border dark:border-cyber-cardBorder border-gray-200 rounded-2xl p-6">
          <h2 className="font-black dark:text-cyber-text text-light-text text-lg mb-5">Key Features</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { icon: Shield, title: "Mobile OTP Verification", desc: "Every reporter is verified via mobile OTP to prevent platform misuse and ensure accountability.", color: "cyber-primary" },
              { icon: Zap, title: "Gemini AI Engine", desc: "AI standardizes multilingual form submissions, generates professional report cards and analyzes sighting consistency.", color: "cyber-warning" },
              { icon: Globe2, title: "Pan-India Coverage", desc: "Covers all 28 states, 8 UTs and all districts. No geographic restriction on reporting or searching.", color: "cyber-success" },
              { icon: FileText, title: "Structured Missing Diary", desc: "7-section guided form covering all aspects of a missing person report with save-and-continue support.", color: "cyber-secondary" },
              { icon: Eye, title: "Public Sighting System", desc: "Unique report URLs allow any citizen to submit sightings, which are analyzed by AI for case consistency.", color: "cyber-warning" },
              { icon: Users, title: "Multi-Language Support", desc: "Fully translated interface in English, Hindi and Bengali. AI standardizes regional language inputs.", color: "cyber-primary" },
            ].map((f) => (
              <div key={f.title} className="flex gap-3 dark:bg-cyber-surface bg-gray-50 rounded-xl p-4 border dark:border-cyber-cardBorder border-gray-200">
                <div className={`w-9 h-9 rounded-lg bg-${f.color}/10 flex items-center justify-center flex-shrink-0`}>
                  <f.icon size={18} className={`text-${f.color}`} />
                </div>
                <div>
                  <div className="font-bold dark:text-cyber-text text-light-text text-sm mb-1">{f.title}</div>
                  <div className="text-xs dark:text-cyber-muted text-light-muted leading-relaxed">{f.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Technology Stack */}
        <div className="dark:bg-cyber-card bg-white border dark:border-cyber-cardBorder border-gray-200 rounded-2xl p-6">
          <h2 className="font-black dark:text-cyber-text text-light-text text-lg mb-4">Technology Stack</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[
              { name: "Next.js 14", role: "Full-stack Framework" },
              { name: "TypeScript", role: "Type-safe Development" },
              { name: "Tailwind CSS", role: "Responsive UI" },
              { name: "Prisma ORM", role: "Database Layer" },
              { name: "SQLite (Dev)", role: "Local Database" },
              { name: "Gemini AI", role: "AI Engine (Google)" },
            ].map((tech) => (
              <div key={tech.name} className="dark:bg-cyber-surface bg-gray-50 border dark:border-cyber-cardBorder border-gray-200 rounded-lg p-3 text-center">
                <div className="font-bold dark:text-cyber-primary text-light-primary text-sm">{tech.name}</div>
                <div className="text-xs dark:text-cyber-muted text-light-muted mt-0.5">{tech.role}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Hackathon Note */}
        <div className="dark:bg-cyber-card bg-white border dark:border-cyber-cardBorder border-gray-200 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-3">
            <Award size={18} className="dark:text-cyber-warning text-yellow-500" />
            <h2 className="font-black dark:text-cyber-text text-light-text">Hackathon Demonstration Notes</h2>
          </div>
          <ul className="space-y-2 text-sm dark:text-cyber-muted text-light-muted">
            <li>• Demo OTP mode is active by default — no SMS service required for demonstration.</li>
            <li>• Add a valid Gemini API key in .env to enable full AI report generation and sighting analysis.</li>
            <li>• Telegram bot alert delivery requires a configured TELEGRAM_BOT_TOKEN and TELEGRAM_CHANNEL_ID.</li>
            <li>• The database is SQLite (file-based, zero external setup). Switch to PostgreSQL for production.</li>
            <li>• All 5 seed cases represent realistic national scenarios across different Indian states.</li>
            <li>• Camera verification works in modern browsers with HTTPS or localhost.</li>
          </ul>
        </div>

        {/* Disclaimer */}
        <div className="dark:bg-cyber-surface bg-yellow-50 border dark:border-yellow-500/30 border-yellow-200 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle size={18} className="text-yellow-500" />
            <h2 className="font-black dark:text-cyber-text text-light-text">Legal Disclaimer</h2>
          </div>
          <p className="text-sm dark:text-yellow-400 text-yellow-700 leading-relaxed">
            {t.legalNotice}
          </p>
          <p className="text-sm dark:text-yellow-400 text-yellow-700 mt-3 leading-relaxed">
            This platform is an educational and prototype demonstration. It is not affiliated with any government ministry, state police force or national missing persons bureau. For official missing person registration, please contact your nearest police station.
          </p>
        </div>
      </div>

      {sosOpen && <SOSModal onClose={() => setSosOpen(false)} t={t} />}
    </div>
  );
}
