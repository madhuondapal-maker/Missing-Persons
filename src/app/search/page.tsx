"use client";

import Navbar from "@/components/Navbar";
import SearchPanel from "@/components/SearchPanel";
import { useLanguage } from "@/context/LanguageContext";
import { useState } from "react";
import SOSModal from "@/components/SOSModal";
import OTPModal from "@/components/OTPModal";
import CameraVerificationModal from "@/components/CameraVerificationModal";
import MissingPersonForm from "@/components/MissingPersonForm";
import ReportCardModal from "@/components/ReportCardModal";

type ModalStep = "none" | "otp" | "camera" | "form" | "report";

export default function SearchPage() {
  const { t } = useLanguage();
  const [sosOpen, setSosOpen] = useState(false);
  const [modal, setModal] = useState<ModalStep>("none");
  const [sessionToken, setSessionToken] = useState("");
  const [reporterMobile, setReporterMobile] = useState("");
  const [reporterPhotoProof, setReporterPhotoProof] = useState("");
  const [reporterVerificationQuality, setReporterVerificationQuality] = useState<any>(null);
  const [completedCase, setCompletedCase] = useState<any>(null);

  return (
    <div className="min-h-screen dark:bg-cyber-bg bg-light-bg">
      <Navbar onReportClick={() => setModal("otp")} onSOSClick={() => setSosOpen(true)} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-10">
        <div className="mb-6">
          <h1 className="text-2xl font-black dark:text-cyber-text text-light-text">
            {t.search.title}
          </h1>
          <p className="text-sm dark:text-cyber-muted text-light-muted mt-1">
            Search across all registered missing person reports across India
          </p>
        </div>
        <SearchPanel />
      </div>

      {sosOpen && <SOSModal onClose={() => setSosOpen(false)} t={t} />}
      {modal === "otp" && (
        <OTPModal
          onClose={() => setModal("none")}
          onVerified={(token, mobile) => {
            setSessionToken(token);
            setReporterMobile(mobile);
            setModal("camera");
          }}
        />
      )}
      {modal === "camera" && (
        <CameraVerificationModal
          onClose={() => setModal("none")}
          onConfirm={(photo, quality) => {
            setReporterPhotoProof(photo);
            setReporterVerificationQuality(quality);
            setModal("form");
          }}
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
