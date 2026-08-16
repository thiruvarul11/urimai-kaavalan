import React from 'react';
import { Banner } from '@urimai-kaavalan/ui';
import { Link } from 'react-router-dom';
import { Scale, Calendar, FileText, AlertCircle, Shield, CheckCircle2, ChevronRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const CourtDashboard: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
      <Banner message="DEMONSTRATION ENVIRONMENT — SYNTHETIC DATA ONLY — NOT A REAL PERSON" type="demo" />

      {/* Header */}
      <div className="bg-slate-900 border-b border-slate-800 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 px-2.5 py-0.5 bg-amber-500/10 border border-amber-500/30 rounded text-xs font-semibold text-amber-400 mb-2">
              <Scale className="w-3.5 h-3.5" />
              <span>JUDICIAL COURT HALL DESK</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">{t('court.title')}</h1>
            <p className="text-xs text-slate-400">XVIII Metropolitan Magistrate Court, Chennai • Court Hall 4</p>
          </div>

          <Link to="/" className="text-xs text-amber-400 font-semibold">← {t('nav.home')}</Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-8">
        {/* Integration Boundary */}
        <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-xl flex items-center justify-between text-xs">
          <div className="flex items-center space-x-2 text-amber-400 font-bold">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>E-COURTS / NJDG INTEGRATION BOUNDARY: MOCK (OFFICIAL AUTHORIZATION REQUIRED)</span>
          </div>
          <span className="px-2 py-0.5 bg-amber-500/20 text-amber-300 text-[10px] font-bold rounded">DEMO MODE</span>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Scheduled Hearings Today</span>
            <p className="text-2xl font-extrabold text-white">12 Listed</p>
            <span className="text-xs text-amber-400">Court Hall 4 Cause List</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Statutory Bail Petitions Listed</span>
            <p className="text-2xl font-extrabold text-emerald-400">1 Petition</p>
            <span className="text-xs text-slate-400">Crl.OP/2026/1029</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Human Advocate Signoff</span>
            <p className="text-2xl font-extrabold text-emerald-400">APPROVED</p>
            <span className="text-xs text-slate-400">Adv. R. Ramanathan Signed</span>
          </div>
        </div>

        {/* Cause List / Hearings */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-white flex items-center space-x-2">
            <Calendar className="w-5 h-5 text-amber-400" />
            <span>{t('court.hearings')}</span>
          </h2>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4 shadow-xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-0.5 bg-amber-500/20 text-amber-400 border border-amber-500/30 text-xs font-semibold rounded">
                    BAIL PETITION LISTED
                  </span>
                  <span className="text-xs font-mono text-slate-400">Crl.OP/2026/1029</span>
                </div>
                <h3 className="text-lg font-bold text-white">State vs Murugan S.</h3>
                <p className="text-xs text-slate-400">
                  FIR-2026-00421 • B-1 North Beach PS • Sec 303 BNS • Accused: Murugan S. (Puzhal I Custody)
                </p>
              </div>

              <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg text-xs">
                <span className="text-slate-500 block">Hearing Date & Time</span>
                <span className="font-bold text-emerald-400">20 Aug 2026 at 10:30 AM</span>
              </div>
            </div>

            <div className="p-4 bg-slate-950 border border-slate-800 rounded-lg space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-amber-400">AI-Assisted Decision Support Summary (AI_DRAFT):</span>
                <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 text-[10px] font-bold rounded">HUMAN ADVOCATE APPROVED</span>
              </div>
              <p className="text-slate-300 leading-relaxed">
                Undertrial has completed 45 days in custody. Under Section 479(1) of BNSS 2023, undertrial satisfies the 1/3rd detention threshold for first-time offenders. Legal Aid Defense Counsel has verified the record and submitted statutory bail brief.
              </p>
              <span className="text-[10px] text-slate-500 block">
                * Note: AI generates decision support briefs. Final bail orders are passed exclusively by the presiding Magistrate.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
