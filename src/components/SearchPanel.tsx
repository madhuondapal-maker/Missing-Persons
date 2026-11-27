"use client";

import { useEffect, useState } from "react";
import {
  Search, Filter, MapPin, Calendar, User, ChevronRight, AlertCircle, Loader, ExternalLink
} from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { formatDate } from "@/lib/utils";

const INDIA_STATES = [
  "All India","Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chandigarh",
  "Chhattisgarh","Delhi","Goa","Gujarat","Haryana","Himachal Pradesh","Jammu & Kashmir",
  "Jharkhand","Karnataka","Kerala","Ladakh","Madhya Pradesh","Maharashtra","Manipur",
  "Meghalaya","Mizoram","Nagaland","Odisha","Puducherry","Punjab","Rajasthan","Sikkim",
  "Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal",
];

interface SearchPanelProps {
  initialStatus?: string;
}

export default function SearchPanel({ initialStatus = "" }: SearchPanelProps) {
  const { t } = useLanguage();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState(initialStatus);
  const [state, setState] = useState("All India");
  const [gender, setGender] = useState("ALL");
  const [cases, setCases] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  const fetchCases = async () => {
    setLoading(true);
    setError("");
    setHasSearched(true);

    const params = new URLSearchParams();
    if (query.trim()) params.set("query", query.trim());
    if (status && status !== "ALL") params.set("status", status);
    if (state && state !== "All India") params.set("state", state);
    if (gender && gender !== "ALL") params.set("gender", gender);

    try {
      const res = await fetch(`/api/cases?${params}`);
      const data = await res.json();
      if (data.success) {
        setCases(data.data);
      } else {
        setError(data.error || "Search failed.");
      }
    } catch (_e) {
      setError("Network error. Could not reach the server.");
    } finally {
      setLoading(false);
    }
  };

  // Trigger initial load on mount
  useEffect(() => {
    fetchCases();
  }, []);

  const statusColor = (s: string) => {
    switch (s) {
      case "ACTIVE": return "status-active";
      case "SOLVED": return "status-solved";
      case "PENDING": return "status-pending";
      case "VERIFIED": return "status-verified";
      default: return "dark:bg-cyber-surface bg-gray-100 dark:text-cyber-muted text-light-muted";
    }
  };

  return (
    <div className="space-y-5">
      {/* Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 dark:text-cyber-muted text-light-muted" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && fetchCases()}
            placeholder={t.search.searchPlaceholder}
            className="w-full pl-10 pr-4 py-3 dark:bg-cyber-surface bg-white dark:border-cyber-cardBorder border-gray-300 border rounded-xl text-sm dark:text-cyber-text text-light-text placeholder:dark:text-cyber-muted placeholder:text-gray-400 focus:border-cyber-primary focus:outline-none focus:ring-2 focus:ring-cyber-primary/20 transition-all"
          />
        </div>
        <button
          onClick={fetchCases}
          className="flex items-center gap-2 bg-gradient-to-r from-cyber-primary to-cyber-secondary text-white font-bold px-5 py-3 rounded-xl hover:opacity-90 transition-all text-sm"
        >
          <Search size={16} />
          Search
        </button>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <div>
          <label className="block text-xs dark:text-cyber-muted text-light-muted mb-1 font-semibold">{t.search.stateFilter}</label>
          <select
            value={state}
            onChange={(e) => setState(e.target.value)}
            className="w-full dark:bg-cyber-surface bg-white dark:border-cyber-cardBorder border-gray-300 border rounded-lg px-3 py-2 text-sm dark:text-cyber-text text-light-text focus:border-cyber-primary focus:outline-none"
          >
            {INDIA_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs dark:text-cyber-muted text-light-muted mb-1 font-semibold">{t.search.genderFilter}</label>
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            className="w-full dark:bg-cyber-surface bg-white dark:border-cyber-cardBorder border-gray-300 border rounded-lg px-3 py-2 text-sm dark:text-cyber-text text-light-text focus:border-cyber-primary focus:outline-none"
          >
            <option value="ALL">{t.search.allGenders}</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Transgender">Transgender</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div>
          <label className="block text-xs dark:text-cyber-muted text-light-muted mb-1 font-semibold">{t.search.statusFilter}</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full dark:bg-cyber-surface bg-white dark:border-cyber-cardBorder border-gray-300 border rounded-lg px-3 py-2 text-sm dark:text-cyber-text text-light-text focus:border-cyber-primary focus:outline-none"
          >
            <option value="ALL">{t.search.allStatuses}</option>
            <option value="ACTIVE">Active</option>
            <option value="SOLVED">Solved</option>
            <option value="PENDING">Pending Review</option>
            <option value="VERIFIED">Verified</option>
          </select>
        </div>
      </div>

      {/* Results */}
      {error && (
        <div className="flex items-center gap-2 text-cyber-emergency text-sm bg-cyber-emergency/10 border border-cyber-emergency/30 rounded-xl px-4 py-3">
          <AlertCircle size={16} />
          {error}
        </div>
      )}

      {loading && (
        <div className="flex items-center justify-center gap-3 py-12 dark:text-cyber-muted text-light-muted">
          <Loader size={20} className="spin" />
          <span>Searching national missing persons registry...</span>
        </div>
      )}

      {!loading && hasSearched && cases.length === 0 && (
        <div className="text-center py-12 dark:text-cyber-muted text-light-muted">
          <Search size={40} className="mx-auto mb-3 opacity-30" />
          <p>{t.search.noResults}</p>
          <p className="text-xs mt-1">Try searching by name, Application ID, state, or district.</p>
        </div>
      )}

      {!loading && cases.length > 0 && (
        <>
          <div className="text-xs dark:text-cyber-muted text-light-muted">
            Showing <strong className="dark:text-cyber-primary text-light-primary">{cases.length}</strong> result{cases.length !== 1 ? "s" : ""}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {cases.map((c) => (
              <CaseCard key={c.id} caseItem={c} statusColor={statusColor} t={t} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function CaseCard({ caseItem: c, statusColor, t }: { caseItem: any; statusColor: (s: string) => string; t: any }) {
  return (
    <div className="dark:bg-cyber-card bg-white border dark:border-cyber-cardBorder border-gray-200 rounded-xl overflow-hidden card-hover">
      {/* Photo */}
      <div className="relative h-48 bg-gray-900 overflow-hidden">
        <img
          src={c.photoUrl || "https://images.unsplash.com/photo-1544717305-2782549b5136?w=400&fit=crop&q=70"}
          alt={c.fullName}
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1544717305-2782549b5136?w=400&fit=crop&q=70";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        <div className="absolute top-2 right-2">
          <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded-full ${statusColor(c.status)}`}>
            {c.status}
          </span>
        </div>
        <div className="absolute bottom-2 left-2">
          <div className="text-xs text-white/70 font-mono">{c.applicationId}</div>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="font-black dark:text-cyber-text text-light-text truncate">
          {c.fullName}
          {c.nickname && <span className="font-normal text-sm dark:text-cyber-muted text-light-muted"> ({c.nickname})</span>}
        </h3>
        <div className="mt-2 space-y-1 text-xs dark:text-cyber-muted text-light-muted">
          <div className="flex items-center gap-1.5">
            <User size={11} />
            {c.age} years · {c.gender}
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin size={11} />
            {c.cityVillage}, {c.district}, {c.state}
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar size={11} />
            Missing since: {formatDate(c.missingDate)}
          </div>
        </div>

        {c.aiPublicAppeal && (
          <p className="text-xs dark:text-cyber-muted text-light-muted mt-2 italic line-clamp-2 leading-relaxed">
            {c.aiPublicAppeal}
          </p>
        )}

        {/* Actions */}
        <div className="flex gap-2 mt-3">
          <Link
            href={`/report/${c.applicationId}`}
            className="flex-1 flex items-center justify-center gap-1.5 text-xs bg-cyber-primary/10 border border-cyber-primary/30 dark:text-cyber-primary text-light-primary font-semibold py-2 rounded-lg hover:bg-cyber-primary/20 transition-all"
          >
            <ExternalLink size={12} />
            {t.search.viewDetails}
          </Link>
          <Link
            href={`/report/${c.applicationId}#sighting`}
            className="flex-1 flex items-center justify-center gap-1.5 text-xs bg-cyber-warning/10 border border-cyber-warning/30 text-cyber-warning font-semibold py-2 rounded-lg hover:bg-cyber-warning/20 transition-all"
          >
            {t.search.reportSighting}
          </Link>
        </div>
      </div>
    </div>
  );
}
