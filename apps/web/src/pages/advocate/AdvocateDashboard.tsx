import React, { useState } from 'react';
import { Banner } from '@urimai-kaavalan/ui';
import { Link } from 'react-router-dom';
import { Scale, Briefcase, Calendar, AlertCircle, FileText, ChevronRight, UserCheck, Upload, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { BailEligibilityCard } from '../../components/BailEligibilityCard';
import { DocumentOCRModal } from '../../components/DocumentOCRModal';
import { BailAssessmentResult, OCRProcessingResult } from '@urimai-kaavalan/types';
import { useLanguage } from '../../context/LanguageContext';

export const AdvocateDashboard: React.FC = () => {
  const { t } = useLanguage();
  const [isOCRModalOpen, setIsOCRModalOpen] = useState(false);
  const [signoffSuccess, setSignoffSuccess] = useState(false);

  const sampleAssessment: BailAssessmentResult = {
    id: 'eval-advocate-1',
    caseId: 'demo-case-id',
    eligibilityStatus: 'ELIGIBLE',
    confidenceBand: 'HIGH',
    confidenceScore: 0.94,
    statutoryRef: 'BNSS 2023, Section 479(1)',
    custodyDaysServed: 45,
    sentenceThreshold: 0.33,
    chargesheetDeadlineStatus: 'WITHIN_DEADLINE',
    factors: [
      {
        title: 'Statutory Detention Threshold Met (1/3rd Sentence Served)',
        status: 'MET',
        description: 'Undertrial has served 45 days in custody, exceeding the 1/3rd sentence threshold under BNSS Section 479.',
        sourceRef: 'BNSS 2023, Section 479(1)',
      },
      {
        title: 'First-Time Offender Benefit Applicable',
        status: 'MET',
        description: 'No prior criminal record. Eligible for statutory bail on personal bond.',
        sourceRef: 'BNSS 2023, Section 479 Proviso',
      },
    ],
    recommendedAction: 'File immediate statutory bail application before Magistrate under Section 479 BNSS.',
    humanReviewStatus: 'PENDING_REVIEW',
    disclaimer: 'AI-assisted eligibility screening for informational purposes. Final bail decision rests solely with the competent Judicial Court.',
    createdAt: new Date().toISOString(),
  };

  const sampleOCRResult: OCRProcessingResult = {
    documentId: 'doc-fir-00421',
    ocrStatus: 'COMPLETED',
    extractedFields: {
      prisonerName: 'Murugan S.',
      firNumber: 'FIR-2026-00421',
      policeStation: 'B-1 North Beach PS',
      sections: 'Section 303(2) BNS, Section 126(2) BNS',
      arrestDate: '2026-07-01',
      courtName: 'XVIII Metropolitan Magistrate Court',
      cnrNumber: 'TNCH010042102026',
    },
    confidenceScore: 0.92,
    summary: 'FIR #FIR-2026-00421 registered at B-1 North Beach PS under sections Section 303(2) BNS, Section 126(2) BNS. Accused: Murugan S..',
    userConfirmed: false,
  };

  const handleReviewSignoff = (status: 'APPROVED' | 'REJECTED', notes: string) => {
    sampleAssessment.humanReviewStatus = status === 'APPROVED' ? 'APPROVED' : 'REJECTED';
    sampleAssessment.reviewerNotes = notes;
    setSignoffSuccess(true);
    setTimeout(() => setSignoffSuccess(false), 3000);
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
              <span>LEGAL AID DEFENSE COUNSEL SYSTEM (LADCS)</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">Advocate Workspace — Adv. R. Ramanathan</h1>
            <p className="text-xs text-slate-400">DLSA Panel Advocate • Bar Council No: TN/1482/2012</p>
          </div>

          <div className="flex items-center space-x-3 text-xs font-bold">
            <button
              onClick={() => setIsOCRModalOpen(true)}
              className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-amber-400 border border-slate-700 rounded-xl flex items-center space-x-2 shadow-sm"
            >
              <Upload className="w-4 h-4" />
              <span>Scan Document OCR</span>
            </button>

            <Link
              to="/advocate/hearings"
              className="px-4 py-2.5 bg-amber-600 hover:bg-amber-500 text-slate-950 rounded-xl flex items-center space-x-2 shadow-sm"
            >
              <Calendar className="w-4 h-4" />
              <span>Upcoming Hearings (1)</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Assigned Cases</span>
            <p className="text-2xl font-extrabold text-white">3 Active</p>
            <span className="text-xs text-amber-400">DLSA Legal Aid Cases</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Statutory Bail Eligible</span>
            <p className="text-2xl font-extrabold text-emerald-400">1 Case</p>
            <span className="text-xs text-slate-400">Sec 187 BNSS / 167 CrPC</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Pending Court Hearings</span>
            <p className="text-2xl font-extrabold text-white">1 Scheduled</p>
            <span className="text-xs text-slate-400">20th Aug 2026 (Sessions)</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">PLV Field Surveys</span>
            <p className="text-2xl font-extrabold text-white">2 Completed</p>
            <span className="text-xs text-slate-400">Puzhal Prison Intake</span>
          </div>
        </div>

        {signoffSuccess && (
          <div className="p-4 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-xl text-xs flex items-center space-x-2 font-bold">
            <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
            <span>Human Legal Reviewer Signoff successfully recorded into immutable Audit Log!</span>
          </div>
        )}

        {/* Explainable Bail Assessment with Advocate Signoff */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-white flex items-center space-x-2">
            <ShieldCheck className="w-5 h-5 text-amber-400" />
            <span>AI Decision Support & Human Advocate Signoff Control</span>
          </h2>
          <BailEligibilityCard assessment={sampleAssessment} canReview={true} onReviewSignoff={handleReviewSignoff} />
        </div>

        {/* Active Cases Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">DLSA Assigned Legal Aid Cases</h2>
            <Link to="/advocate/cases" className="text-xs text-amber-400 hover:text-amber-300 font-semibold flex items-center space-x-1">
              <span>View All Assigned Cases</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-0.5 bg-amber-500/20 text-amber-400 border border-amber-500/30 text-xs font-semibold rounded">
                    BAIL PETITION FILED
                  </span>
                  <span className="text-xs font-mono text-slate-400">Crl.OP/2026/1029</span>
                </div>
                <h3 className="text-lg font-bold text-white">State vs Murugan S.</h3>
                <p className="text-xs text-slate-400">
                  FIR-2026-00421 • B-1 North Beach PS • Sec 303 BNS • Accused: Murugan S. (Puzhal I Custody)
                </p>
              </div>

              <Link
                to="/advocate/cases/demo-case-id"
                className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold rounded-lg text-xs transition-colors flex items-center justify-center space-x-1.5 shrink-0"
              >
                <span>Open Case Workspace</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg">
                <span className="text-slate-500 block">Arrest Date</span>
                <span className="font-bold text-white">18 July 2026</span>
              </div>

              <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg">
                <span className="text-slate-500 block">Chargesheet Due Date</span>
                <span className="font-bold text-amber-400">16 Sept 2026 (60 Days)</span>
              </div>

              <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg">
                <span className="text-slate-500 block">Next Court Hearing</span>
                <span className="font-bold text-emerald-400">20 Aug 2026 (Court Hall 4)</span>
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
