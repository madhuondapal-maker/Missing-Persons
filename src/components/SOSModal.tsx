"use client";

import { AlertTriangle, Phone, X } from "lucide-react";

interface SOSModalProps {
  onClose: () => void;
  t: any;
}

export default function SOSModal({ onClose, t }: SOSModalProps) {
  const handleCall = () => {
    window.location.href = "tel:112";
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center modal-backdrop px-4">
      <div className="relative dark:bg-cyber-card bg-white border-2 border-cyber-emergency rounded-2xl p-8 max-w-md w-full text-center shadow-emergency alert-blink">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 dark:text-cyber-muted text-light-muted hover:text-cyber-emergency"
        >
          <X size={20} />
        </button>

        <div className="w-16 h-16 rounded-full bg-cyber-emergency/20 flex items-center justify-center mx-auto mb-4">
          <AlertTriangle size={32} className="text-cyber-emergency" />
        </div>

        <h2 className="text-xl font-black text-cyber-emergency mb-2">
          {t.sosModal.title}
        </h2>

        <p className="dark:text-cyber-text text-light-text text-sm mb-6 leading-relaxed">
          {t.sosModal.confirmText}
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-5">
          <button
            onClick={handleCall}
            className="flex items-center justify-center gap-2 bg-cyber-emergency hover:bg-red-600 text-white font-bold px-6 py-3 rounded-xl transition-all shadow-emergency text-sm flex-1"
          >
            <Phone size={18} />
            {t.sosModal.call112}
          </button>
          <button
            onClick={onClose}
            className="flex items-center justify-center gap-2 dark:bg-cyber-surface bg-gray-100 dark:text-cyber-muted text-light-muted hover:dark:text-cyber-text hover:text-light-text font-semibold px-6 py-3 rounded-xl transition-all text-sm flex-1"
          >
            {t.sosModal.cancel}
          </button>
        </div>

        <div className="dark:bg-cyber-surface bg-yellow-50 border dark:border-yellow-500/30 border-yellow-300 rounded-lg p-3">
          <p className="text-xs dark:text-yellow-400 text-yellow-700 leading-relaxed">
            ⚠️ {t.sosModal.warning}
          </p>
        </div>
      </div>
    </div>
  );
}
