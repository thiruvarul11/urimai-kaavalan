import React, { useState } from 'react';
import { Banner } from '@urimai-kaavalan/ui';
import { Link } from 'react-router-dom';
import { Building2, Shield, Users, Clock, AlertTriangle, CheckCircle2, ChevronRight } from 'lucide-react';
import { BailEligibilityCard } from '../../components/BailEligibilityCard';
import { BailAssessmentResult } from '@urimai-kaavalan/types';
import { useLanguage } from '../../context/LanguageContext';

export const PrisonDashboard: React.FC = () => {
  const { t } = useLanguage();

  const sampleAssessment: BailAssessmentResult = {
    id: 'eval-prison-1',
    caseId: 'demo-case-id',
    eligibilityStatus: 'ELIGIBLE',
    confidenceBand: 'HIGH',
    confidenceScore: 0.92,
    statutoryRef: 'BNSS 2023, Section 479(1)',
    custodyDaysServed: 45,
    sentenceThreshold: 0.33,
    chargesheetDeadlineStatus: 'WITHIN_DEADLINE',
    factors: [
      {
        title: 'Custody Served Threshold (1/3rd Sentence Exceeded)',
        status: 'MET',
        description: 'Prisoner has served 45 days in custody under Section 479 BNSS.',
        sourceRef: 'BNSS 2023, Section 479(1)',
      },
    ],
    recommendedAction: 'Notify DLSA Legal Aid Advocate for immediate bail application filing.',
    humanReviewStatus: 'PENDING_REVIEW',
    disclaimer: 'AI-assisted eligibility assessment — NOT a court decision. Final bail decision rests solely with the competent Judicial Court.',
    createdAt: new Date().toISOString(),
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
      <Banner message="DEMONSTRATION ENVIRONMENT — SYNTHETIC DATA ONLY — NOT A REAL PERSON" type="demo" />

      {/* Header */}
      <div className="bg-slate-900 border-b border-slate-800 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 px-2.5 py-0.5 bg-emerald-500/10 border border-emerald-500/30 rounded text-xs font-semibold text-emerald-400 mb-2">
              <Building2 className="w-3.5 h-3.5" />
              <span>CENTRAL PRISON PUZHAL I — CUSTODY DESK</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">{t('prison.title')}</h1>
            <p className="text-xs text-slate-400">Superintendent K. Rajasekaran • Prison Code: PRISON-PUZHAL-01</p>
          </div>

          <Link to="/" className="text-xs text-amber-400 font-semibold">← {t('nav.home')}</Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-8">
        {/* Integration Boundary */}
        <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-xl flex items-center justify-between text-xs">
          <div className="flex items-center space-x-2 text-amber-400 font-bold">
            <AlertTriangle className="w-4 h-4 flex-shrink-0" />
            <span>E-PRISONS NATIONAL SYSTEM BOUNDARY: MOCK (OFFICIAL AUTHORIZATION REQUIRED)</span>
          </div>
          <span className="px-2 py-0.5 bg-amber-500/20 text-amber-300 text-[10px] font-bold rounded">DEMO MODE</span>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Total Undertrial Population</span>
            <p className="text-2xl font-extrabold text-white">842 Inmates</p>
            <span className="text-xs text-emerald-400">Central Prison Puzhal I</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">BNSS 479 Flagged Eligible</span>
            <p className="text-2xl font-extrabold text-emerald-400">12 Prisoners</p>
            <span className="text-xs text-slate-400">1/3rd Detention Threshold Served</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">DLSA Legal Aid Kiosk</span>
            <p className="text-2xl font-extrabold text-white">Active</p>
            <span className="text-xs text-slate-400">PLV Field Desk Stationed</span>
          </div>
        </div>

        {/* Prisoner Custody List */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-white flex items-center space-x-2">
            <Users className="w-5 h-5 text-emerald-400" />
            <span>{t('prison.custodyList')}</span>
          </h2>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-6 shadow-xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div className="space-y-1">
                <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-semibold rounded">
                  BNSS SEC 479 ELIGIBLE
                </span>
                <h3 className="text-lg font-bold text-white">Murugan S. (Custody No: PRISON-PUZHAL-2026-0891)</h3>
                <p className="text-xs text-slate-400">
                  Admitted: 18 July 2026 • Days in Custody: 45 Days • Offense: Sec 303 BNS
                </p>
              </div>

              <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg text-xs">
                <span className="text-slate-500 block">Assigned Advocate</span>
                <span className="font-bold text-amber-400">Adv. R. Ramanathan (DLSA)</span>
              </div>
            </div>

            {/* Screening Card */}
            <BailEligibilityCard assessment={sampleAssessment} canReview={false} />
          </div>
        </div>
      </div>
    </div>
  );
};
