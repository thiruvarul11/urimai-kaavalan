import React, { useState } from 'react';
import { Banner } from '@urimai-kaavalan/ui';
import { Link } from 'react-router-dom';
import { Scale, Users, ClipboardCheck, AlertTriangle, ChevronRight, Plus, Upload, CheckCircle2, ShieldAlert } from 'lucide-react';
import { DocumentOCRModal } from '../../components/DocumentOCRModal';
import { OCRProcessingResult } from '@urimai-kaavalan/types';
import { useLanguage } from '../../context/LanguageContext';

export const PLVDashboard: React.FC = () => {
  const { t } = useLanguage();
  const [isOCRModalOpen, setIsOCRModalOpen] = useState(false);
  const [escalated, setEscalated] = useState(false);

  const sampleOCRResult: OCRProcessingResult = {
    documentId: 'doc-fir-plv-1',
    ocrStatus: 'COMPLETED',
    extractedFields: {
      prisonerName: 'Murugan S.',
      firNumber: 'FIR-2026-00421',
      policeStation: 'B-1 North Beach PS',
      sections: 'Section 303 BNS',
      arrestDate: '2026-07-01',
    },
    confidenceScore: 0.92,
    summary: 'FIR #FIR-2026-00421 registered at B-1 North Beach PS under Section 303 BNS. Accused: Murugan S..',
    userConfirmed: false,
  };

  const handleEscalate = () => {
    setEscalated(true);
    setTimeout(() => setEscalated(false), 3000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
      <Banner message="DEMONSTRATION ENVIRONMENT — SYNTHETIC DATA — NOT A REAL CASE" type="demo" />

      {/* Header */}
      <div className="bg-slate-900 border-b border-slate-800 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 px-2.5 py-0.5 bg-amber-500/10 border border-amber-500/30 rounded text-xs font-semibold text-amber-400 mb-2">
              <Scale className="w-3.5 h-3.5" />
              <span>PARALEGAL VOLUNTEER (PLV) FIELD DESK</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">Welcome, Meenakshi Sundaram (PLV)</h1>
            <p className="text-xs text-slate-400">Badge: PLV-CHN-2024-042 • Area: Central Prison Puzhal & North Beach PS</p>
          </div>

          <div className="flex items-center space-x-3 text-xs font-bold">
            <button
              onClick={() => setIsOCRModalOpen(true)}
              className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-amber-400 border border-slate-700 rounded-xl flex items-center space-x-2 shadow-sm"
            >
              <Upload className="w-4 h-4" />
              <span>Scan FIR / Remand Document</span>
            </button>

            <Link
              to="/plv/verification"
              className="px-4 py-2.5 bg-amber-600 hover:bg-amber-500 text-slate-950 rounded-xl flex items-center space-x-2 shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>New Field Verification Form</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-8">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Assigned Field Intake</span>
            <p className="text-2xl font-extrabold text-white">2 Assigned</p>
            <span className="text-xs text-amber-400">Undertrial Survey Queue</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Family Contacts Verified</span>
            <p className="text-2xl font-extrabold text-emerald-400">1 Completed</p>
            <span className="text-xs text-slate-400">Kavitha S. (Verified)</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">DLSA Escalations</span>
            <p className="text-2xl font-extrabold text-white">1 Escalated</p>
            <span className="text-xs text-slate-400">Panel Advocate Assigned</span>
          </div>
        </div>

        {escalated && (
          <div className="p-4 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-xl text-xs flex items-center space-x-2 font-bold">
            <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
            <span>Case successfully escalated to DLSA Panel Advocate for urgent statutory bail filing!</span>
          </div>
        )}

        {/* Assigned Queue */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">Assigned Field Verification Queue</h2>
            <Link to="/plv/cases" className="text-xs text-amber-400 font-semibold">View All →</Link>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4 shadow-xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div className="space-y-1">
                <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-semibold rounded">
                  FAMILY VERIFIED
                </span>
                <h3 className="text-lg font-bold text-white">Prisoner Intake: Murugan S.</h3>
                <p className="text-xs text-slate-400">
                  Puzhal Prison Custody No: PRISON-PUZHAL-2026-0891 • Family: Kavitha S. (+91 98765 43210)
                </p>
              </div>

              <div className="flex items-center space-x-3">
                <button
                  onClick={handleEscalate}
                  className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-amber-400 border border-slate-700 text-xs font-bold rounded-lg flex items-center space-x-1.5"
                >
                  <ShieldAlert className="w-4 h-4" />
                  <span>Escalate to DLSA Advocate</span>
                </button>

                <Link
                  to="/plv/cases/demo-case-id"
                  className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold rounded-lg text-xs flex items-center justify-center space-x-1"
                >
                  <span>View Survey & Notes</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg flex items-center space-x-2 text-emerald-400">
                <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                <span>Prisoner Remand Order Verified</span>
              </div>
              <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg flex items-center space-x-2 text-emerald-400">
                <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                <span>Undertrial Family Contacted</span>
              </div>
              <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg flex items-center space-x-2 text-amber-400">
                <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                <span>Surety Solvency Proof Pending</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Document OCR Modal */}
      <DocumentOCRModal
        isOpen={isOCRModalOpen}
        onClose={() => setIsOCRModalOpen(false)}
        ocrResult={sampleOCRResult}
        onConfirmSave={(confirmed) => {
          setIsOCRModalOpen(false);
        }}
      />
    </div>
  );
};
