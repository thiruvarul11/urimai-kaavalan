import React, { useState } from 'react';
import { Banner } from '@urimai-kaavalan/ui';
import { Link } from 'react-router-dom';
import { Shield, FileText, Upload, Clock, AlertCircle, ChevronRight, CheckCircle2, Search } from 'lucide-react';
import { DocumentOCRModal } from '../../components/DocumentOCRModal';
import { OCRProcessingResult } from '@urimai-kaavalan/types';
import { useLanguage } from '../../context/LanguageContext';

export const PoliceDashboard: React.FC = () => {
  const { t } = useLanguage();
  const [isOCRModalOpen, setIsOCRModalOpen] = useState(false);
  const [chargesheetUpdated, setChargesheetUpdated] = useState(false);

  const sampleOCRResult: OCRProcessingResult = {
    documentId: 'doc-fir-police-1',
    ocrStatus: 'COMPLETED',
    extractedFields: {
      prisonerName: 'Murugan S.',
      firNumber: 'FIR-2026-00421',
      policeStation: 'B-1 North Beach PS',
      sections: 'Section 303(2) BNS, Section 126(2) BNS',
      arrestDate: '2026-07-18',
    },
    confidenceScore: 0.94,
    summary: 'FIR #FIR-2026-00421 registered at B-1 North Beach PS under Sec 303(2) BNS. Accused: Murugan S..',
    userConfirmed: false,
  };

  const handleUpdateChargesheet = () => {
    setChargesheetUpdated(true);
    setTimeout(() => setChargesheetUpdated(false), 3000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
      <Banner message="DEMONSTRATION ENVIRONMENT — SYNTHETIC DATA ONLY — NOT A REAL PERSON" type="demo" />

      {/* Header */}
      <div className="bg-slate-900 border-b border-slate-800 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 px-2.5 py-0.5 bg-blue-500/10 border border-blue-500/30 rounded text-xs font-semibold text-blue-400 mb-2">
              <Shield className="w-3.5 h-3.5" />
              <span>POLICE & INVESTIGATION DESK (CCTNS NODE)</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">{t('police.title')}</h1>
            <p className="text-xs text-slate-400">Inspector S. Anbazhagan • Station Code: B-1 North Beach PS, Chennai</p>
          </div>

          <div className="flex items-center space-x-3 text-xs font-bold">
            <button
              onClick={() => setIsOCRModalOpen(true)}
              className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-blue-400 border border-slate-700 rounded-xl flex items-center space-x-2 shadow-sm"
            >
              <Upload className="w-4 h-4" />
              <span>{t('police.firScan')}</span>
            </button>
            <Link to="/" className="text-xs text-amber-400 font-semibold">← {t('nav.home')}</Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-8">
        {/* Integration Badge */}
        <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-xl flex items-center justify-between text-xs">
          <div className="flex items-center space-x-2 text-amber-400 font-bold">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>CCTNS / ICJS INTEGRATION BOUNDARY: MOCK (OFFICIAL AUTHORIZATION REQUIRED)</span>
          </div>
          <span className="px-2 py-0.5 bg-amber-500/20 text-amber-300 text-[10px] font-bold rounded">DEMO MODE</span>
        </div>

        {chargesheetUpdated && (
          <div className="p-4 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-xl text-xs flex items-center space-x-2 font-bold">
            <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
            <span>Chargesheet status updated in police record and logged in Audit Trail!</span>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Active Remand Cases</span>
            <p className="text-2xl font-extrabold text-white">4 Pending</p>
            <span className="text-xs text-blue-400">B-1 Police Station</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Chargesheet 60-Day Deadline</span>
            <p className="text-2xl font-extrabold text-amber-400">1 Approaching</p>
            <span className="text-xs text-slate-400">Due 16 Sept 2026</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">DLSA Legal Aid Status</span>
            <p className="text-2xl font-extrabold text-emerald-400">Advocate Assigned</p>
            <span className="text-xs text-slate-400">Adv. R. Ramanathan</span>
          </div>
        </div>

        {/* Police Records List */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-white flex items-center space-x-2">
            <FileText className="w-5 h-5 text-blue-400" />
            <span>{t('police.records')}</span>
          </h2>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4 shadow-xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div className="space-y-1">
                <span className="px-2 py-0.5 bg-blue-500/20 text-blue-400 border border-blue-500/30 text-xs font-semibold rounded">
                  UNDER INVESTIGATION
                </span>
                <h3 className="text-lg font-bold text-white">FIR-2026-00421 — State vs Murugan S.</h3>
                <p className="text-xs text-slate-400">
                  Arrested: 18 July 2026 • Offense: Sec 303 BNS • Remand: Central Prison Puzhal I
                </p>
              </div>

              <button
                onClick={handleUpdateChargesheet}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-slate-950 font-bold rounded-lg text-xs flex items-center justify-center space-x-1.5 shrink-0"
              >
                <span>Update Chargesheet Filing</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg">
                <span className="text-slate-500 block">Investigating Officer</span>
                <span className="font-bold text-white">Ins. S. Anbazhagan</span>
              </div>
              <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg">
                <span className="text-slate-500 block">Statutory Chargesheet Window</span>
                <span className="font-bold text-amber-400">60 Days (Sec 187 BNSS)</span>
              </div>
              <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg">
                <span className="text-slate-500 block">Remand Court</span>
                <span className="font-bold text-emerald-400">XVIII Metropolitan Magistrate</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <DocumentOCRModal
        isOpen={isOCRModalOpen}
        onClose={() => setIsOCRModalOpen(false)}
        ocrResult={sampleOCRResult}
        onConfirmSave={() => setIsOCRModalOpen(false)}
      />
    </div>
  );
};
