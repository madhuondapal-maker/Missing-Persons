"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import SOSModal from "@/components/SOSModal";
import { useLanguage } from "@/context/LanguageContext";
import { Shield, Users, Eye, CheckCircle, Clock, AlertTriangle, Loader, ChevronRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import { formatDate } from "@/lib/utils";

export default function AdminPage() {
  const { t } = useLanguage();
  const [sosOpen, setSosOpen] = useState(false);
  const [cases, setCases] = useState<any[]>([]);
  const [sightings, setSightings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ activeCases: 0, solvedCases: 0, pendingCases: 0, totalCases: 0 });
  const [selectedTab, setSelectedTab] = useState<"cases" | "sightings">("cases");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([
      fetch("/api/cases").then((r) => r.json()),
      fetch("/api/sightings").then((r) => r.json()),
      fetch("/api/stats").then((r) => r.json()),
    ]).then(([casesData, sightingsData, statsData]) => {
      if (casesData.success) setCases(casesData.data);
      if (sightingsData.success) setSightings(sightingsData.sightings);
      if (statsData.success) setStats(statsData.data);
    }).finally(() => setLoading(false));
  }, []);

  const updateCaseStatus = async (applicationId: string, status: string) => {
    setUpdatingId(applicationId);
    try {
      const res = await fetch(`/api/cases/${applicationId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (data.success) {
        setCases((prev) =>
          prev.map((c) => (c.applicationId === applicationId ? { ...c, status } : c))
        );
        // Refresh stats
        const statsRes = await fetch("/api/stats").then((r) => r.json());
        if (statsRes.success) setStats(statsRes.data);
      }
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen dark:bg-cyber-bg bg-light-bg flex items-center justify-center">
        <Loader size={40} className="text-cyber-primary spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen dark:bg-cyber-bg bg-light-bg">
      <Navbar onReportClick={() => {}} onSOSClick={() => setSosOpen(true)} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-10">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-cyber-primary/20 flex items-center justify-center">
            <Shield size={20} className="text-cyber-primary" />
          </div>
          <div>
            <h1 className="font-black dark:text-cyber-text text-light-text text-xl">Police / Admin Review Portal</h1>
            <p className="text-xs dark:text-cyber-muted text-light-muted">Case management and sighting verification dashboard</p>
          </div>
          <div className="ml-auto dark:bg-yellow-500/10 bg-yellow-50 border dark:border-yellow-500/30 border-yellow-200 rounded-lg px-3 py-1.5 text-xs text-yellow-500 font-semibold">
            ⚠ Demo Mode — No authentication required for prototype
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          {[
            { label: "Total Cases", value: stats.totalCases, color: "cyber-secondary" },
            { label: "Active Alerts", value: stats.activeCases, color: "cyber-emergency" },
            { label: "Solved", value: stats.solvedCases, color: "cyber-success" },
            { label: "Sightings", value: sightings.length, color: "cyber-warning" },
          ].map((s) => (
            <div key={s.label} className="dark:bg-cyber-card bg-white border dark:border-cyber-cardBorder border-gray-200 rounded-xl p-4 text-center">
              <div className={`text-2xl font-black text-${s.color}`}>{s.value}</div>
              <div className="text-xs dark:text-cyber-muted text-light-muted">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-5">
          <TabBtn active={selectedTab === "cases"} onClick={() => setSelectedTab("cases")}>
            <Users size={14} />
            All Cases ({cases.length})
          </TabBtn>
          <TabBtn active={selectedTab === "sightings"} onClick={() => setSelectedTab("sightings")}>
            <Eye size={14} />
            Public Sightings ({sightings.length})
          </TabBtn>
        </div>

        {/* Cases Table */}
        {selectedTab === "cases" && (
          <div className="dark:bg-cyber-card bg-white border dark:border-cyber-cardBorder border-gray-200 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="dark:bg-cyber-surface bg-gray-50 border-b dark:border-cyber-cardBorder border-gray-200">
                  <tr>
                    {["App ID", "Name", "Age/Gender", "State/District", "Missing Date", "Status", "Actions"].map((h) => (
                      <th key={h} className="text-left px-4 py-3 text-xs dark:text-cyber-muted text-light-muted font-bold uppercase tracking-wider">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y dark:divide-cyber-cardBorder divide-gray-100">
                  {cases.map((c) => (
                    <tr key={c.applicationId} className="hover:dark:bg-cyber-surface hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 font-mono text-xs dark:text-cyber-primary text-light-primary">{c.applicationId}</td>
                      <td className="px-4 py-3 dark:text-cyber-text text-light-text font-semibold">{c.fullName}</td>
                      <td className="px-4 py-3 dark:text-cyber-muted text-light-muted text-xs">{c.age} · {c.gender}</td>
                      <td className="px-4 py-3 dark:text-cyber-muted text-light-muted text-xs">{c.district}, {c.state}</td>
                      <td className="px-4 py-3 dark:text-cyber-muted text-light-muted text-xs">{formatDate(c.missingDate)}</td>
                      <td className="px-4 py-3">
                        <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                          c.status === "ACTIVE" ? "status-active" :
                          c.status === "SOLVED" ? "status-solved" :
                          c.status === "PENDING" ? "status-pending" : "status-verified"
                        }`}>
                          {c.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <select
                            value={c.status}
                            onChange={(e) => updateCaseStatus(c.applicationId, e.target.value)}
                            disabled={updatingId === c.applicationId}
                            className="text-xs dark:bg-cyber-surface bg-white dark:border-cyber-cardBorder border-gray-200 border rounded-lg px-2 py-1 dark:text-cyber-text text-light-text focus:outline-none focus:border-cyber-primary"
                          >
                            <option value="ACTIVE">Active</option>
                            <option value="PENDING">Pending</option>
                            <option value="VERIFIED">Verified</option>
                            <option value="SOLVED">Solved</option>
                          </select>
                          {updatingId === c.applicationId && <Loader size={12} className="spin text-cyber-primary" />}
                          <Link
                            href={`/report/${c.applicationId}`}
                            target="_blank"
                            className="dark:text-cyber-primary text-light-primary hover:underline"
                          >
                            <ExternalLink size={13} />
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Sightings Panel */}
        {selectedTab === "sightings" && (
          <div className="space-y-4">
            {sightings.length === 0 && (
              <div className="text-center py-16 dark:text-cyber-muted text-light-muted">
                <Eye size={40} className="mx-auto mb-3 opacity-30" />
                <p>No public sightings have been submitted yet.</p>
              </div>
            )}
            {sightings.map((s: any) => {
              let analysis: any = null;
              try { analysis = JSON.parse(s.aiAnalysisJson || "null"); } catch (_e) {}
              return (
                <div key={s.id} className="dark:bg-cyber-card bg-white border dark:border-cyber-cardBorder border-gray-200 rounded-xl p-5">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div>
                      <div className="font-bold dark:text-cyber-text text-light-text">
                        Sighting – {s.case?.fullName}
                        <span className="ml-2 text-xs font-mono dark:text-cyber-primary text-light-primary">{s.case?.applicationId}</span>
                      </div>
                      <div className="text-xs dark:text-cyber-muted text-light-muted mt-1">
                        {s.sightingLocation} · {formatDate(s.sightingDate)} {s.sightingTime || ""}
                      </div>
                    </div>
                    <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border flex-shrink-0 ${
                      s.status === "VERIFIED" ? "status-solved" :
                      s.status === "DISMISSED" ? "dark:bg-gray-700 text-gray-400 border-gray-600" : "status-pending"
                    }`}>
                      {s.status.replace("_", " ")}
                    </span>
                  </div>
                  <p className="text-sm dark:text-cyber-muted text-light-muted leading-relaxed mb-3">{s.description}</p>
                  {analysis && (
                    <div className={`text-xs rounded-lg px-3 py-2 ${analysis.possible_match ? "bg-cyber-success/10 border border-cyber-success/30 text-cyber-success" : "bg-cyber-emergency/10 border border-cyber-emergency/30 text-cyber-emergency"}`}>
                      <strong>AI Analysis:</strong> {analysis.recommendation} · Confidence: <strong>{analysis.confidence_level}</strong>
                      {analysis.matching_observations?.length > 0 && (
                        <div className="mt-1">Matches: {analysis.matching_observations.join("; ")}</div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {sosOpen && <SOSModal onClose={() => setSosOpen(false)} t={t} />}
    </div>
  );
}

function TabBtn({ active, onClick, children }: any) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
        active
          ? "bg-cyber-primary text-black"
          : "dark:bg-cyber-card bg-white dark:text-cyber-muted text-light-muted border dark:border-cyber-cardBorder border-gray-200 hover:dark:border-cyber-primary hover:border-light-primary"
      }`}
    >
      {children}
    </button>
  );
}
