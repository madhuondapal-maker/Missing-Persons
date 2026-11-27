"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import {
  MapPin, Calendar, User, AlertTriangle, CheckCircle, Clock, Loader,
  Phone, MessageCircle, Share2, ChevronRight, Send, Eye, X, FileText, Shield
} from "lucide-react";
import Navbar from "@/components/Navbar";
import SOSModal from "@/components/SOSModal";
import { useLanguage } from "@/context/LanguageContext";
import { formatDate } from "@/lib/utils";

export default function ReportDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const { t } = useLanguage();
  const [caseData, setCaseData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sosOpen, setSosOpen] = useState(false);
  const [sightingOpen, setSightingOpen] = useState(false);
  const [submittingSuccess, setSubmittingSuccess] = useState(false);
  const [sightingLoading, setSightingLoading] = useState(false);
  const [sightingError, setSightingError] = useState("");
  const [aiAnalysis, setAiAnalysis] = useState<any>(null);

  const [sightingForm, setSightingForm] = useState({
    witnessName: "",
    witnessContact: "",
    witnessEmail: "",
    sightingLocation: "",
    landmark: "",
    sightingDate: new Date().toISOString().split("T")[0],
    sightingTime: "",
    description: "",
    consentGranted: false,
  });

  useEffect(() => {
    if (!id) return;
    fetch(`/api/cases/${id}`)
      .then((r) => r.json())
      .then((d) => {
        if (d.success) setCaseData(d.case);
        else setError("Missing person report not found.");
      })
      .catch(() => setError("Failed to load report."))
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash === "#sighting") {
      setSightingOpen(true);
    }
  }, []);

  const handleSightingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sightingForm.consentGranted) { setSightingError("Please confirm the consent declaration."); return; }
    if (!sightingForm.witnessContact || !sightingForm.sightingLocation || !sightingForm.description) {
      setSightingError("Contact number, location and description are required.");
      return;
    }
    setSightingLoading(true);
    setSightingError("");

    try {
      const res = await fetch("/api/sightings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          applicationId: id,
          ...sightingForm,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setSubmittingSuccess(true);
        setAiAnalysis(data.aiAnalysis);
        setSightingOpen(false);
      } else {
        setSightingError(data.error || "Submission failed.");
      }
    } catch (_e) {
      setSightingError("Network error.");
    } finally {
      setSightingLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen dark:bg-cyber-bg bg-light-bg flex items-center justify-center">
        <Loader size={40} className="text-cyber-primary spin" />
      </div>
    );
  }

  if (error || !caseData) {
    return (
      <div className="min-h-screen dark:bg-cyber-bg bg-light-bg flex items-center justify-center">
        <div className="text-center">
          <AlertTriangle size={48} className="text-cyber-emergency mx-auto mb-4" />
          <p className="dark:text-cyber-text text-light-text font-bold text-lg">{error || "Report not found"}</p>
        </div>
      </div>
    );
  }

  const appUrl = typeof window !== "undefined" ? window.location.origin : "";
  const whatsappText = encodeURIComponent(
    `🚨 MISSING PERSON ALERT\n\nName: ${caseData.fullName}\nAge: ${caseData.age}\nLast seen: ${caseData.cityVillage}, ${caseData.state}\nMissing since: ${caseData.missingDate}\n\n${caseData.aiPublicAppeal || ""}\n\nFull report: ${appUrl}/report/${id}`
  );

  const statusColor = caseData.status === "ACTIVE" ? "text-cyber-emergency" :
    caseData.status === "SOLVED" ? "text-cyber-success" : "text-cyber-warning";

  return (
    <div className="min-h-screen dark:bg-cyber-bg bg-light-bg">
      <Navbar onReportClick={() => {}} onSOSClick={() => setSosOpen(true)} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-10">
        {/* Alert Banner */}
        {caseData.status === "ACTIVE" && (
          <div className="mb-6 bg-cyber-emergency/10 border border-cyber-emergency/40 rounded-xl px-4 py-3 flex items-center gap-3 alert-blink">
            <AlertTriangle size={18} className="text-cyber-emergency flex-shrink-0" />
            <div>
              <span className="text-sm font-black text-cyber-emergency">ACTIVE MISSING PERSON ALERT</span>
              <span className="text-xs dark:text-cyber-muted text-light-muted ml-2">Application ID: {caseData.applicationId}</span>
            </div>
          </div>
        )}
        {caseData.status === "SOLVED" && (
          <div className="mb-6 bg-cyber-success/10 border border-cyber-success/40 rounded-xl px-4 py-3 flex items-center gap-3">
            <CheckCircle size={18} className="text-cyber-success flex-shrink-0" />
            <span className="text-sm font-black text-cyber-success">THIS CASE HAS BEEN RESOLVED — Person Found</span>
          </div>
        )}

        {/* Main Card */}
        <div className="dark:bg-cyber-card bg-white border dark:border-cyber-cardBorder border-gray-200 rounded-2xl overflow-hidden shadow-lg">
          {/* Header with Photo */}
          <div className="relative">
            <div className="h-32 bg-gradient-to-r from-cyber-bg via-cyber-surface to-cyber-bg dark:block hidden" />
            <div className="h-32 bg-gradient-to-r from-blue-100 via-cyan-50 to-blue-100 dark:hidden block" />

            <div className="absolute -bottom-16 left-6">
              <img
                src={caseData.photoUrl || "https://images.unsplash.com/photo-1544717305-2782549b5136?w=200&h=240&fit=crop&q=80"}
                alt={caseData.fullName}
                className="w-32 h-32 rounded-xl border-4 border-cyber-emergency shadow-emergency object-cover"
              />
            </div>
            <div className="absolute top-4 right-4">
              <span className={`text-xs font-black uppercase px-3 py-1 rounded-full border ${
                caseData.status === "ACTIVE" ? "status-active" :
                caseData.status === "SOLVED" ? "status-solved" : "status-pending"
              }`}>
                {caseData.status}
              </span>
            </div>
          </div>

          <div className="pt-20 p-6">
            <div className="flex items-start justify-between flex-wrap gap-3 mb-5">
              <div>
                <h1 className="text-2xl font-black dark:text-cyber-text text-light-text">
                  {caseData.fullName}
                  {caseData.nickname && (
                    <span className="font-normal text-base dark:text-cyber-muted text-light-muted"> ({caseData.nickname})</span>
                  )}
                </h1>
                <p className="text-xs dark:text-cyber-muted text-light-muted font-mono mt-1">
                  ID: {caseData.applicationId}
                </p>
              </div>

              {/* Quick Actions */}
              <div className="flex gap-2">
                <a
                  href={`https://wa.me/?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs bg-green-500/10 border border-green-500/30 text-green-500 font-semibold px-3 py-2 rounded-lg hover:bg-green-500/20 transition-all"
                >
                  <MessageCircle size={14} />
                  WhatsApp
                </a>
                <button
                  onClick={() => navigator.share?.({ title: `Missing: ${caseData.fullName}`, url: `${appUrl}/report/${id}` }).catch(() => {})}
                  className="flex items-center gap-1.5 text-xs dark:bg-cyber-surface bg-gray-100 border dark:border-cyber-cardBorder border-gray-200 dark:text-cyber-muted text-light-muted font-semibold px-3 py-2 rounded-lg hover:dark:bg-cyber-cardBorder hover:bg-gray-200 transition-all"
                >
                  <Share2 size={14} />
                  Share
                </button>
              </div>
            </div>

            {/* Key Info Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-6 dark:bg-cyber-surface bg-gray-50 rounded-xl p-4 border dark:border-cyber-cardBorder border-gray-200">
              <InfoItem label="Age" value={`${caseData.age} years`} />
              <InfoItem label="Gender" value={caseData.gender} />
              <InfoItem label="Height" value={caseData.height} />
              <InfoItem label="Blood Group" value={caseData.bloodGroup || "Unknown"} />
              <InfoItem label="Missing Date" value={formatDate(caseData.missingDate)} />
              <InfoItem label="Missing Time" value={caseData.missingTime || "Unknown"} />
              <InfoItem label="District" value={caseData.district} />
              <InfoItem label="State" value={caseData.state} />
            </div>

            {/* AI Summary */}
            {caseData.aiStandardSummary && (
              <div className="mb-5">
                <div className="flex items-center gap-2 mb-2">
                  <Shield size={14} className="text-cyber-primary" />
                  <span className="text-xs font-bold dark:text-cyber-primary text-light-primary uppercase tracking-wider">AI-Standardized Summary</span>
                </div>
                <p className="text-sm dark:text-cyber-muted text-light-muted leading-relaxed dark:bg-cyber-surface bg-gray-50 rounded-lg p-3 border dark:border-cyber-cardBorder border-gray-200">
                  {caseData.aiStandardSummary}
                </p>
              </div>
            )}

            {/* Physical & Location */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
              <div>
                <h3 className="font-bold dark:text-cyber-text text-light-text text-sm mb-3 flex items-center gap-2">
                  <User size={14} className="dark:text-cyber-primary text-light-primary" />
                  Physical Description
                </h3>
                <div className="space-y-2 text-sm dark:text-cyber-muted text-light-muted">
                  <p><strong className="dark:text-cyber-text text-light-text">Hair:</strong> {caseData.hairColour} {caseData.hairStyle ? `· ${caseData.hairStyle}` : ""}</p>
                  {caseData.eyeColour && <p><strong className="dark:text-cyber-text text-light-text">Eyes:</strong> {caseData.eyeColour}</p>}
                  <p><strong className="dark:text-cyber-text text-light-text">Clothing:</strong> {caseData.topWear || "Top"} & {caseData.bottomWear || "Bottom"}</p>
                  {caseData.footwear && <p><strong className="dark:text-cyber-text text-light-text">Footwear:</strong> {caseData.footwear}</p>}
                  {caseData.accessories && <p><strong className="dark:text-cyber-text text-light-text">Accessories:</strong> {caseData.accessories}</p>}
                  <p className="text-cyber-warning font-semibold">
                    Identifying Marks: {caseData.identifyingMarks}
                  </p>
                </div>
              </div>
              <div>
                <h3 className="font-bold dark:text-cyber-text text-light-text text-sm mb-3 flex items-center gap-2">
                  <MapPin size={14} className="dark:text-cyber-primary text-light-primary" />
                  Last Known Location
                </h3>
                <div className="space-y-2 text-sm dark:text-cyber-muted text-light-muted">
                  <p>{caseData.fullAddress}</p>
                  {caseData.landmark && <p><strong className="dark:text-cyber-text text-light-text">Landmark:</strong> {caseData.landmark}</p>}
                  <p><strong className="dark:text-cyber-text text-light-text">Last seen by:</strong> {caseData.lastSeenBy || "Unknown"}</p>
                </div>
              </div>
            </div>

            {/* Circumstances */}
            {caseData.circumstances && (
              <div className="mb-5">
                <h3 className="font-bold dark:text-cyber-text text-light-text text-sm mb-2">Circumstances of Disappearance</h3>
                <p className="text-sm dark:text-cyber-muted text-light-muted leading-relaxed dark:bg-cyber-surface bg-gray-50 rounded-lg p-3 border dark:border-cyber-cardBorder border-gray-200">
                  {caseData.circumstances}
                </p>
              </div>
            )}

            {/* Police Info */}
            {caseData.officialComplaintRegistered && (
              <div className="dark:bg-blue-900/20 bg-blue-50 border dark:border-blue-700/30 border-blue-200 rounded-xl p-4 mb-5">
                <div className="flex items-center gap-2 mb-2">
                  <FileText size={14} className="text-blue-500" />
                  <span className="text-xs font-bold text-blue-500 uppercase">Police Complaint Registered</span>
                </div>
                <div className="text-sm dark:text-cyber-muted text-light-muted">
                  <strong className="dark:text-cyber-text text-light-text">Station:</strong> {caseData.policeStationName || "Registered"} · <strong className="dark:text-cyber-text text-light-text">FIR/GD:</strong> {caseData.firGdNumber || "On file"}
                </div>
              </div>
            )}

            {/* AI Public Appeal */}
            {caseData.aiPublicAppeal && (
              <div className="bg-cyber-primary/10 border border-cyber-primary/30 rounded-xl p-4 mb-5">
                <div className="text-xs font-bold text-cyber-primary uppercase tracking-wider mb-2">Public Appeal</div>
                <p className="text-sm dark:text-cyber-text text-light-text leading-relaxed italic">{caseData.aiPublicAppeal}</p>
              </div>
            )}

            {/* Sightings List */}
            {caseData.sightings && caseData.sightings.length > 0 && (
              <div className="mb-5">
                <h3 className="font-bold dark:text-cyber-text text-light-text text-sm mb-3 flex items-center gap-2">
                  <Eye size={14} className="text-cyber-warning" />
                  Registered Sightings ({caseData.sightings.length})
                </h3>
                <div className="space-y-3">
                  {caseData.sightings.map((s: any) => {
                    let analysis: any = null;
                    try { analysis = JSON.parse(s.aiAnalysisJson); } catch {}
                    return (
                      <div key={s.id} className="dark:bg-cyber-surface bg-gray-50 border dark:border-cyber-cardBorder border-gray-200 rounded-lg p-4">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <div>
                            <div className="text-sm font-semibold dark:text-cyber-text text-light-text">
                              {s.sightingLocation}
                              {s.landmark && <span className="text-xs dark:text-cyber-muted text-light-muted"> · near {s.landmark}</span>}
                            </div>
                            <div className="text-xs dark:text-cyber-muted text-light-muted">{formatDate(s.sightingDate)} {s.sightingTime || ""}</div>
                          </div>
                          <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border flex-shrink-0 ${
                            s.status === "VERIFIED" ? "status-solved" :
                            s.status === "DISMISSED" ? "dark:bg-gray-700 text-gray-400 border-gray-600" : "status-pending"
                          }`}>
                            {s.status.replace("_", " ")}
                          </span>
                        </div>
                        <p className="text-xs dark:text-cyber-muted text-light-muted leading-relaxed mb-2">{s.description}</p>
                        {analysis && (
                          <div className={`text-xs rounded-lg px-3 py-2 ${analysis.possible_match ? "bg-cyber-success/10 border border-cyber-success/30 text-cyber-success" : "bg-cyber-emergency/10 border border-cyber-emergency/30 text-cyber-emergency"}`}>
                            <strong>AI Analysis:</strong> {analysis.recommendation} · Confidence: {analysis.confidence_level}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Success sighting message */}
            {submittingSuccess && aiAnalysis && (
              <div className="mb-5 bg-cyber-success/10 border border-cyber-success/30 rounded-xl p-4">
                <div className="font-bold text-cyber-success text-sm mb-2 flex items-center gap-2">
                  <CheckCircle size={16} />
                  Sighting Submitted & AI-Analyzed
                </div>
                <p className="text-xs dark:text-cyber-muted text-light-muted">
                  <strong>AI Recommendation:</strong> {aiAnalysis.recommendation}
                </p>
                <p className="text-xs dark:text-cyber-muted text-light-muted mt-1">
                  Confidence: <strong>{aiAnalysis.confidence_level}</strong> · Possible match: <strong>{aiAnalysis.possible_match ? "Yes" : "No"}</strong>
                </p>
              </div>
            )}

            {/* Sighting CTA */}
            <div className="border-t dark:border-cyber-cardBorder border-gray-200 pt-5">
              <div className="dark:bg-cyber-surface bg-yellow-50 border dark:border-yellow-500/30 border-yellow-200 rounded-xl p-4 mb-4">
                <p className="text-xs dark:text-yellow-400 text-yellow-700 leading-relaxed">
                  <strong>⚠️ Safety Advisory:</strong> If you believe you have located this missing person, avoid direct confrontation or intervention. Contact local police at 112 or the designated authorized contact immediately.
                </p>
              </div>

              {caseData.status !== "SOLVED" && (
                <button
                  onClick={() => setSightingOpen(true)}
                  className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-cyber-warning/80 to-orange-500 text-black font-black py-4 rounded-xl transition-all hover:opacity-90 shadow-md"
                >
                  <Eye size={18} />
                  I HAVE SEEN THIS PERSON — Report Sighting
                  <ChevronRight size={16} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Sighting Modal */}
      {sightingOpen && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center modal-backdrop px-4 overflow-y-auto py-6">
          <div className="relative dark:bg-cyber-card bg-white border dark:border-cyber-cardBorder border-gray-200 rounded-2xl w-full max-w-lg shadow-2xl my-auto">
            <div className="flex items-center justify-between px-6 py-4 border-b dark:border-cyber-cardBorder border-gray-200">
              <h2 className="font-black dark:text-cyber-text text-light-text">Report a Sighting</h2>
              <button onClick={() => setSightingOpen(false)} className="dark:text-cyber-muted text-light-muted hover:text-cyber-emergency">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSightingSubmit} className="p-6 max-h-[70vh] overflow-y-auto space-y-4">
              <div className="dark:bg-cyber-surface bg-blue-50 border dark:border-cyber-cardBorder border-blue-200 rounded-lg p-3 text-xs dark:text-cyber-muted text-blue-700">
                You are submitting a sighting for: <strong className="dark:text-cyber-primary text-light-primary">{caseData.fullName}</strong> ({caseData.applicationId})
              </div>

              <SightField label="Your Name" optional>
                <input type="text" value={sightingForm.witnessName} onChange={(e) => setSightingForm((f) => ({ ...f, witnessName: e.target.value }))} placeholder="Your name (optional)" className="sf-input" />
              </SightField>
              <SightField label="Contact Number" required>
                <input type="tel" value={sightingForm.witnessContact} onChange={(e) => setSightingForm((f) => ({ ...f, witnessContact: e.target.value }))} placeholder="Mobile number for follow-up" className="sf-input" />
              </SightField>
              <SightField label="Email Address" optional>
                <input type="email" value={sightingForm.witnessEmail} onChange={(e) => setSightingForm((f) => ({ ...f, witnessEmail: e.target.value }))} placeholder="Email (optional)" className="sf-input" />
              </SightField>
              <SightField label="Sighting Location" required>
                <input type="text" value={sightingForm.sightingLocation} onChange={(e) => setSightingForm((f) => ({ ...f, sightingLocation: e.target.value }))} placeholder="Area, street, landmark, city" className="sf-input" />
              </SightField>
              <SightField label="Nearby Landmark" optional>
                <input type="text" value={sightingForm.landmark} onChange={(e) => setSightingForm((f) => ({ ...f, landmark: e.target.value }))} placeholder="Nearest identifiable landmark" className="sf-input" />
              </SightField>
              <div className="grid grid-cols-2 gap-3">
                <SightField label="Date Seen" required>
                  <input type="date" value={sightingForm.sightingDate} onChange={(e) => setSightingForm((f) => ({ ...f, sightingDate: e.target.value }))} className="sf-input" />
                </SightField>
                <SightField label="Approx. Time" optional>
                  <input type="time" value={sightingForm.sightingTime} onChange={(e) => setSightingForm((f) => ({ ...f, sightingTime: e.target.value }))} className="sf-input" />
                </SightField>
              </div>
              <SightField label="Sighting Description" required>
                <textarea
                  value={sightingForm.description}
                  onChange={(e) => setSightingForm((f) => ({ ...f, description: e.target.value }))}
                  placeholder="Describe what you observed in as much detail as possible — clothing, behavior, direction, companions..."
                  rows={4}
                  className="sf-input resize-none"
                />
              </SightField>

              <label className="flex items-start gap-3 cursor-pointer p-3 dark:bg-cyber-surface bg-gray-50 rounded-lg border dark:border-cyber-cardBorder border-gray-200">
                <input
                  type="checkbox"
                  checked={sightingForm.consentGranted}
                  onChange={(e) => setSightingForm((f) => ({ ...f, consentGranted: e.target.checked }))}
                  className="mt-0.5 w-4 h-4 accent-cyber-primary flex-shrink-0"
                />
                <span className="text-xs dark:text-cyber-muted text-light-muted leading-relaxed">
                  I confirm this information is truthful to the best of my knowledge and I consent to it being shared with the authorized family and police for investigation purposes. I understand that my contact details are kept confidential and not published publicly.
                </span>
              </label>

              {sightingError && (
                <div className="text-cyber-emergency text-xs bg-cyber-emergency/10 border border-cyber-emergency/30 rounded-lg px-3 py-2">
                  {sightingError}
                </div>
              )}

              <div className="flex gap-3">
                <button type="button" onClick={() => setSightingOpen(false)} className="flex-1 dark:bg-cyber-surface bg-gray-100 dark:text-cyber-muted text-light-muted font-semibold py-3 rounded-xl text-sm">
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={sightingLoading}
                  className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-cyber-warning to-orange-500 text-black font-bold py-3 rounded-xl text-sm disabled:opacity-50"
                >
                  {sightingLoading ? <Loader size={16} className="spin" /> : <Send size={16} />}
                  {sightingLoading ? "Submitting..." : "Submit Sighting"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {sosOpen && <SOSModal onClose={() => setSosOpen(false)} t={t} />}

      <style jsx>{`
        .sf-input {
          width: 100%;
          background: rgba(10, 20, 40, 0.5);
          border: 1px solid rgba(30, 53, 87, 1);
          border-radius: 0.5rem;
          padding: 0.625rem 0.75rem;
          font-size: 0.875rem;
          color: #F4F7FB;
          transition: border-color 0.2s;
        }
        .sf-input:focus {
          outline: none;
          border-color: #00D4FF;
          box-shadow: 0 0 0 2px rgba(0, 212, 255, 0.15);
        }
        :global(.light) .sf-input, :not(:global(.dark)) .sf-input {
          background: white;
          border-color: #E2E8F0;
          color: #142238;
        }
      `}</style>
    </div>
  );
}

function SightField({ label, required, optional, children }: any) {
  return (
    <div>
      <label className="block text-xs font-semibold dark:text-cyber-muted text-light-muted mb-1.5">
        {label} {required && <span className="text-cyber-emergency">*</span>}
        {optional && <span className="text-xs font-normal dark:text-cyber-muted/50 text-gray-400 ml-1">(Optional)</span>}
      </label>
      {children}
    </div>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-xs dark:text-cyber-muted text-light-muted uppercase tracking-wider font-bold mb-0.5">{label}</div>
      <div className="text-sm dark:text-cyber-text text-light-text font-semibold">{value}</div>
    </div>
  );
}
