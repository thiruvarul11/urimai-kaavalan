import React, { useState } from 'react';
import { Banner } from '@urimai-kaavalan/ui';
import { Link } from 'react-router-dom';
import { ShieldCheck, FileCheck, CheckCircle2, XCircle, AlertCircle, ChevronRight, UserCheck } from 'lucide-react';
import { BailEligibilityCard } from '../../components/BailEligibilityCard';
import { BailAssessmentResult } from '@urimai-kaavalan/types';
import { useLanguage } from '../../context/LanguageContext';

export const LegalReviewerDashboard: React.FC = () => {
  const { t } = useLanguage();
  const [reviewStatus, setReviewStatus] = useState<'PENDING' | 'APPROVED' | 'REJECTED'>('PENDING');
  const [reviewToast, setReviewToast] = useState(false);

  const sampleAssessment: BailAssessmentResult = {
    id: 'eval-reviewer-1',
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
        title: 'Statutory Detention Threshold Met (1/3rd Sentence Exceeded)',
        status: 'MET',
        description: 'Undertrial has served 45 days in custody under Section 479 BNSS.',
        sourceRef: 'BNSS 2023, Section 479(1)',
      },
    ],
    recommendedAction: 'Approve AI statutory bail screening brief for filing before Magistrate.',
    humanReviewStatus: reviewStatus === 'APPROVED' ? 'APPROVED' : reviewStatus === 'REJECTED' ? 'REJECTED' : 'PENDING_REVIEW',
    disclaimer: 'AI-assisted eligibility screening — NOT a court decision. Final bail decision rests solely with the competent Judicial Court.',
    createdAt: new Date().toISOString(),
  };

  const handleReviewSignoff = (status: 'APPROVED' | 'REJECTED', notes: string) => {
    setReviewStatus(status);
    setReviewToast(true);
    setTimeout(() => setReviewToast(false), 3000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
      <Banner message="DEMONSTRATION ENVIRONMENT — SYNTHETIC DATA ONLY — NOT A REAL PERSON" type="demo" />

      {/* Header */}
      <div className="bg-slate-900 border-b border-slate-800 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 px-2.5 py-0.5 bg-amber-500/10 border border-amber-500/30 rounded text-xs font-semibold text-amber-400 mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>SENIOR LEGAL REVIEWER & AI GOVERNANCE DESK</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">{t('reviewer.title')}</h1>
            <p className="text-xs text-slate-400">Senior Legal Reviewer: Adv. N. Krishnaswamy • Bar Council No: TN/892/2004</p>
          </div>

          <Link to="/" className="text-xs text-amber-400 font-semibold">← {t('nav.home')}</Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-8">
        {reviewToast && (
          <div className="p-4 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-xl text-xs flex items-center space-x-2 font-bold">
            <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
            <span>Human Legal Reviewer Signoff successfully recorded into immutable HumanOverrideLog Audit Trail!</span>
          </div>
        )}

        {/* Governance Notice */}
        <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs space-y-2">
          <div className="flex items-center space-x-2 text-amber-400 font-bold">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>HUMAN-IN-THE-LOOP AI GOVERNANCE MANDATE</span>
          </div>
          <p className="text-slate-300">
            All AI-generated bail eligibility briefs, statutory citation validations, and RAG petition drafts are initialized in <code className="text-amber-400 bg-slate-900 px-1 py-0.5 rounded">AI_DRAFT</code> state. No record can transition to formal filing without explicit human reviewer signoff.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Pending AI Draft Reviews</span>
            <p className="text-2xl font-extrabold text-amber-400">1 Pending</p>
            <span className="text-xs text-slate-400">Section 479 BNSS Brief</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Approved Human Reviews</span>
            <p className="text-2xl font-extrabold text-emerald-400">48 Completed</p>
            <span className="text-xs text-slate-400">Immutable Audit Trail Logged</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Citation Provenance Check</span>
            <p className="text-2xl font-extrabold text-emerald-400">100% Validated</p>
            <span className="text-xs text-slate-400">1,060 Provisions Hash Checked</span>
          </div>
        </div>

        {/* Review Queue */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-white flex items-center space-x-2">
            <FileCheck className="w-5 h-5 text-amber-400" />
            <span>{t('reviewer.pendingQueue')}</span>
          </h2>

          <BailEligibilityCard assessment={sampleAssessment} canReview={true} onReviewSignoff={handleReviewSignoff} />
        </div>
      </div>
    </div>
  );
};
