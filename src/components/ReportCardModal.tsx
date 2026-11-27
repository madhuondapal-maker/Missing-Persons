"use client";

import { useState, useEffect } from "react";
import { X, CheckCircle, Download, Share2, ExternalLink, Loader, Send, MessageCircle, Facebook, Instagram, Copy, QrCode } from "lucide-react";
import QRCode from "qrcode";

interface ReportCardModalProps {
  caseData: any;
  onClose: () => void;
}

export default function ReportCardModal({ caseData, onClose }: ReportCardModalProps) {
  const [sharing, setSharing] = useState<Record<string, "idle" | "loading" | "done" | "failed">>({});
  const [copied, setCopied] = useState(false);
  const [currentTab, setCurrentTab] = useState<"card" | "share">("card");
  const [qrDataUrl, setQrDataUrl] = useState("");

  const appUrl = typeof window !== "undefined" ? window.location.origin : "";
  const publicReportUrl = `${appUrl}/report/${caseData.applicationId}`;

  useEffect(() => {
    QRCode.toDataURL(publicReportUrl, { width: 128, margin: 1, color: { dark: '#00D4FF', light: '#142238' } })
      .then((url: string) => setQrDataUrl(url))
      .catch((_e: any) => {});
  }, [publicReportUrl]);
  const whatsappText = encodeURIComponent(
    `🚨 MISSING PERSON ALERT\n\nName: ${caseData.fullName}\nAge: ${caseData.age}\nLast seen: ${caseData.cityVillage}, ${caseData.district}, ${caseData.state}\nMissing since: ${caseData.missingDate}\n\n${caseData.aiPublicAppeal || ""}\n\nFull report: ${publicReportUrl}`
  );

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(publicReportUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (_e) {
      // fallback
      const ta = document.createElement("textarea");
      ta.value = publicReportUrl;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleTelegramShare = async () => {
    setSharing((prev) => ({ ...prev, telegram: "loading" }));
    try {
      const res = await fetch("/api/share/telegram", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          applicationId: caseData.applicationId,
          missingPersonName: caseData.fullName,
          publicReportUrl,
        }),
      });
      const data = await res.json();
      setSharing((prev) => ({
        ...prev,
        telegram: data.delivered ? "done" : "failed",
      }));
    } catch (_e) {
      setSharing((prev) => ({ ...prev, telegram: "failed" }));
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: `Missing Person: ${caseData.fullName}`,
        text: `Please help locate ${caseData.fullName}, missing from ${caseData.cityVillage}, ${caseData.state}.`,
        url: publicReportUrl,
      });
    } else {
      handleCopyLink();
    }
  };

  const getShareButtonClass = (key: string) => {
    const st = sharing[key] || "idle";
    if (st === "done") return "bg-cyber-success/80 text-white";
    if (st === "failed") return "bg-cyber-emergency/70 text-white";
    if (st === "loading") return "bg-cyber-secondary/60 text-white";
    return "";
  };

  const getShareIcon = (key: string) => {
    const st = sharing[key] || "idle";
    if (st === "loading") return <Loader size={16} className="spin" />;
    if (st === "done") return <CheckCircle size={16} />;
    return null;
  };

  const handleDownloadPDF = async () => {
    try {
      const { default: html2canvas } = await import("html2canvas");
      const { default: jsPDF } = await import("jspdf");
      const element = document.getElementById("report-card");
      if (!element) return;
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#142238",
      });
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "px",
        format: [canvas.width / 2, canvas.height / 2],
      });
      pdf.addImage(imgData, "PNG", 0, 0, canvas.width / 2, canvas.height / 2);
      pdf.save(`SMD-${caseData.applicationId}-MissingPerson-Alert.pdf`);
    } catch (_e: any) {
      alert("PDF download failed. Please try again.");
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center modal-backdrop px-4 py-6 overflow-y-auto">
      <div className="relative dark:bg-cyber-card bg-white border dark:border-cyber-cardBorder border-gray-200 rounded-2xl w-full max-w-2xl shadow-2xl my-auto">
        <button onClick={onClose} className="absolute top-4 right-4 dark:text-cyber-muted text-light-muted hover:text-cyber-emergency z-10">
          <X size={20} />
        </button>

        {/* Header */}
        <div className="p-6 border-b dark:border-cyber-cardBorder border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-cyber-success/20 flex items-center justify-center">
              <CheckCircle size={20} className="text-cyber-success" />
            </div>
            <div>
              <h2 className="font-black dark:text-cyber-text text-light-text text-lg">Report Registered Successfully</h2>
              <p className="text-xs dark:text-cyber-muted text-light-muted">
                Application ID: <span className="font-bold dark:text-cyber-primary text-light-primary">{caseData.applicationId}</span>
              </p>
            </div>
          </div>

          {/* Tab Selector */}
          <div className="flex gap-2 mt-4">
            <TabBtn active={currentTab === "card"} onClick={() => setCurrentTab("card")}>
              Report Card
            </TabBtn>
            <TabBtn active={currentTab === "share"} onClick={() => setCurrentTab("share")}>
              Share Alert
            </TabBtn>
          </div>
        </div>

        {/* Report Card Tab */}
        {currentTab === "card" && (
          <div className="p-6">
            {/* Professional Alert Poster */}
            <div
              id="report-card"
              className="rounded-xl overflow-hidden border-2 border-cyber-emergency shadow-emergency"
            >
              {/* Alert Header */}
              <div className="bg-gradient-to-r from-cyber-emergency to-red-700 py-3 px-4 flex items-center justify-between">
                <div>
                  <div className="text-white font-black text-xs tracking-widest">🚨 MISSING PERSON ALERT</div>
                  <div className="text-red-200 text-[9px] tracking-wider">SMART MISSING DIARY · AI-POWERED PLATFORM · INDIA</div>
                </div>
                <div className="text-right">
                  <div className="text-white text-[10px] font-mono">{caseData.applicationId}</div>
                  <div className="text-red-200 text-[9px]">OFFICIAL ID</div>
                </div>
              </div>

              {/* Main Content */}
              <div className="dark:bg-cyber-surface bg-gray-50 p-4">
                <div className="flex gap-4">
                  {/* Photo */}
                  <div className="flex-shrink-0">
                    <img
                      src={caseData.photoUrl || "https://images.unsplash.com/photo-1544717305-2782549b5136?w=200&h=240&fit=crop&q=80"}
                      alt={caseData.fullName}
                      className="w-28 h-36 object-cover rounded-lg border-2 border-cyber-emergency shadow-md"
                    />
                    <div className="text-center mt-1">
                      <span className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded-full ${
                        caseData.status === "ACTIVE"
                          ? "bg-cyber-emergency/20 text-cyber-emergency border border-cyber-emergency/40"
                          : "bg-cyber-success/20 text-cyber-success border border-cyber-success/40"
                      }`}>
                        {caseData.status}
                      </span>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-black dark:text-cyber-text text-light-text truncate">
                      {caseData.fullName}
                      {caseData.nickname && <span className="text-sm font-normal dark:text-cyber-muted text-light-muted"> ({caseData.nickname})</span>}
                    </h3>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-1 mt-2">
                      <CardDetail label="Age" value={`${caseData.age} years`} />
                      <CardDetail label="Gender" value={caseData.gender} />
                      <CardDetail label="Height" value={caseData.height} />
                      <CardDetail label="Blood Group" value={caseData.bloodGroup || "Not provided"} />
                      <CardDetail label="Missing Date" value={caseData.missingDate} />
                      <CardDetail label="Missing Time" value={caseData.missingTime || "Unknown"} />
                    </div>
                    <div className="mt-2">
                      <CardDetail label="Last Seen" value={`${caseData.fullAddress || caseData.cityVillage}, ${caseData.district}, ${caseData.state}`} />
                      {caseData.landmark && <CardDetail label="Landmark" value={caseData.landmark} />}
                    </div>
                  </div>
                </div>

                {/* Physical Description */}
                <div className="mt-3 dark:bg-cyber-card bg-white rounded-lg p-3 border dark:border-cyber-cardBorder border-gray-200">
                  <div className="text-xs font-bold dark:text-cyber-muted text-light-muted uppercase mb-2 tracking-wider">Physical Description</div>
                  <p className="text-sm dark:text-cyber-text text-light-text leading-relaxed">
                    {caseData.aiPhysicalSummary || `Hair: ${caseData.hairColour || "N/A"} · Wearing: ${caseData.topWear || ""} ${caseData.bottomWear || ""}`}
                  </p>
                  {caseData.identifyingMarks && caseData.identifyingMarks !== "None reported" && (
                    <p className="text-xs text-cyber-warning mt-1">
                      <strong>Identifying Marks:</strong> {caseData.identifyingMarks}
                    </p>
                  )}
                </div>

                {/* AI Public Appeal */}
                {caseData.aiPublicAppeal && (
                  <div className="mt-3 bg-cyber-primary/10 border border-cyber-primary/30 rounded-lg p-3">
                    <div className="text-xs font-bold text-cyber-primary uppercase mb-1 tracking-wider">AI-Generated Public Alert</div>
                    <p className="text-sm dark:text-cyber-text text-light-text leading-relaxed italic">{caseData.aiPublicAppeal}</p>
                  </div>
                )}

                {/* Footer with QR */}
                <div className="mt-3 flex items-center justify-between dark:bg-cyber-card bg-gray-100 rounded-lg p-2.5 gap-3">
                  <div className="flex-1">
                    <div className="text-xs dark:text-cyber-muted text-light-muted">
                      <span className="font-bold dark:text-cyber-primary text-light-primary">Report sightings:</span>{" "}
                      {publicReportUrl}
                    </div>
                    <div className="text-[9px] dark:text-cyber-muted text-light-muted mt-0.5">
                      If located, contact 112
                    </div>
                  </div>
                  {qrDataUrl && (
                    <img src={qrDataUrl} alt="QR Code" className="w-16 h-16 rounded flex-shrink-0" />
                  )}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-2 mt-4">
              <a
                href={publicReportUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm dark:bg-cyber-surface bg-gray-100 dark:text-cyber-primary text-light-primary font-semibold px-4 py-2.5 rounded-xl border dark:border-cyber-primary/30 border-light-primary/30 hover:dark:bg-cyber-card hover:bg-gray-200 transition-all"
              >
                <ExternalLink size={15} />
                Public Report Page
              </a>
              <button
                onClick={handleDownloadPDF}
                className="flex items-center gap-2 text-sm bg-cyber-primary text-black font-bold px-4 py-2.5 rounded-xl hover:bg-cyber-primary/80 transition-all shadow-md"
              >
                <Download size={15} />
                Download PDF
              </button>
            </div>
          </div>
        )}

        {/* Share Tab */}
        {currentTab === "share" && (
          <div className="p-6 space-y-4">
            <p className="text-sm dark:text-cyber-muted text-light-muted">
              Help spread this alert and increase the chances of finding{" "}
              <strong className="dark:text-cyber-text text-light-text">{caseData.fullName}</strong>.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* WhatsApp */}
              <a
                href={`https://wa.me/?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 dark:bg-green-900/30 bg-green-50 border dark:border-green-700/30 border-green-200 text-green-600 dark:text-green-400 font-semibold px-4 py-3 rounded-xl hover:dark:bg-green-900/50 hover:bg-green-100 transition-all"
              >
                <MessageCircle size={20} className="flex-shrink-0" />
                <div>
                  <div className="text-sm font-bold">Share on WhatsApp</div>
                  <div className="text-xs opacity-70">Click-to-share alert text</div>
                </div>
              </a>

              {/* Telegram */}
              <button
                onClick={handleTelegramShare}
                className={`flex items-center gap-3 dark:bg-blue-900/30 bg-blue-50 border dark:border-blue-700/30 border-blue-200 text-blue-500 dark:text-blue-400 font-semibold px-4 py-3 rounded-xl hover:dark:bg-blue-900/50 hover:bg-blue-100 transition-all ${getShareButtonClass("telegram")}`}
              >
                {getShareIcon("telegram") || <Send size={20} className="flex-shrink-0" />}
                <div>
                  <div className="text-sm font-bold">
                    {sharing.telegram === "done" ? "Published to Channel" :
                     sharing.telegram === "failed" ? "Telegram Error (Demo)" :
                     sharing.telegram === "loading" ? "Publishing..." : "Telegram Channel"}
                  </div>
                  <div className="text-xs opacity-70">
                    {sharing.telegram === "done" ? "Successfully dispatched" :
                     sharing.telegram === "failed" ? "Configure bot token in .env" : "Publish via Telegram Bot"}
                  </div>
                </div>
              </button>

              {/* Facebook */}
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(publicReportUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 dark:bg-blue-900/40 bg-blue-50 border dark:border-blue-700/40 border-blue-200 text-blue-700 dark:text-blue-300 font-semibold px-4 py-3 rounded-xl hover:dark:bg-blue-900/60 hover:bg-blue-100 transition-all"
              >
                <Facebook size={20} className="flex-shrink-0" />
                <div>
                  <div className="text-sm font-bold">Share on Facebook</div>
                  <div className="text-xs opacity-70">Share public report link</div>
                </div>
              </a>

              {/* Native Share / Copy */}
              <button
                onClick={handleNativeShare}
                className="flex items-center gap-3 dark:bg-cyber-surface bg-gray-50 border dark:border-cyber-cardBorder border-gray-200 dark:text-cyber-muted text-light-muted font-semibold px-4 py-3 rounded-xl hover:dark:bg-cyber-card hover:bg-gray-100 transition-all"
              >
                <Share2 size={20} className="flex-shrink-0" />
                <div>
                  <div className="text-sm font-bold">Share via Device</div>
                  <div className="text-xs opacity-70">Native share sheet</div>
                </div>
              </button>
            </div>

            {/* Copy Link */}
            <div className="flex gap-2">
              <input
                readOnly
                value={publicReportUrl}
                className="flex-1 cyber-input dark:bg-cyber-surface bg-gray-50 dark:border-cyber-cardBorder border-gray-200 border rounded-lg px-3 py-2.5 text-xs dark:text-cyber-muted text-light-muted font-mono"
              />
              <button
                onClick={handleCopyLink}
                className={`flex items-center gap-2 font-semibold px-4 py-2.5 rounded-lg transition-all text-sm ${
                  copied
                    ? "bg-cyber-success text-white"
                    : "dark:bg-cyber-surface bg-gray-100 dark:text-cyber-primary text-light-primary border dark:border-cyber-primary/30 border-light-primary/30"
                }`}
              >
                {copied ? <CheckCircle size={15} /> : <Copy size={15} />}
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>

            <div className="dark:bg-cyber-surface bg-gray-50 border dark:border-cyber-cardBorder border-gray-200 rounded-xl p-4">
              <div className="text-xs font-bold dark:text-cyber-muted text-light-muted mb-2 uppercase tracking-wider">Distribution Mode</div>
              <div className="flex items-center gap-2 text-yellow-500 text-xs">
                <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                <strong>DEMO MODE ACTIVE</strong> — Social media sharing via platform APIs requires LIVE MODE credentials.
              </div>
              <p className="text-xs dark:text-cyber-muted/70 text-gray-400 mt-2 leading-relaxed">
                WhatsApp and Facebook links use standard web sharing. Telegram requires a configured Bot Token and Channel ID in your .env file.
              </p>
            </div>
          </div>
        )}

        {/* Close */}
        <div className="p-4 border-t dark:border-cyber-cardBorder border-gray-200 flex justify-end">
          <button
            onClick={onClose}
            className="dark:bg-cyber-surface bg-gray-100 dark:text-cyber-muted text-light-muted hover:dark:text-cyber-text hover:text-light-text font-semibold px-5 py-2.5 rounded-xl transition-all text-sm"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

function TabBtn({ active, onClick, children }: any) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
        active
          ? "bg-cyber-primary text-black"
          : "dark:bg-cyber-surface bg-gray-100 dark:text-cyber-muted text-light-muted hover:dark:text-cyber-text hover:text-light-text"
      }`}
    >
      {children}
    </button>
  );
}

function CardDetail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <span className="text-[9px] dark:text-cyber-muted text-light-muted uppercase tracking-wider font-bold">{label}</span>
      <div className="text-xs dark:text-cyber-text text-light-text font-semibold truncate">{value || "—"}</div>
    </div>
  );
}
