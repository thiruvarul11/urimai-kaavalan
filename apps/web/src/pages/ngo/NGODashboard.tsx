import React, { useState } from 'react';
import { Banner } from '@urimai-kaavalan/ui';
import { Link } from 'react-router-dom';
import { HeartHandshake, Users, Shield, Plus, CheckCircle2, ChevronRight, Send } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const NGODashboard: React.FC = () => {
  const { t } = useLanguage();
  const [referralSent, setReferralSent] = useState(false);

  const handleSendReferral = () => {
    setReferralSent(true);
    setTimeout(() => setReferralSent(false), 3000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
      <Banner message="DEMONSTRATION ENVIRONMENT — SYNTHETIC DATA ONLY — NOT A REAL PERSON" type="demo" />

      {/* Header */}
      <div className="bg-slate-900 border-b border-slate-800 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 px-2.5 py-0.5 bg-rose-500/10 border border-rose-500/30 rounded text-xs font-semibold text-rose-400 mb-2">
              <HeartHandshake className="w-3.5 h-3.5" />
              <span>COMMUNITY LEGAL AID & NGO SUPPORT PARTNER DESK</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">{t('ngo.title')}</h1>
            <p className="text-xs text-slate-400">Partner Organization: Justice Rights Foundation • District: Chennai</p>
          </div>

          <Link to="/" className="text-xs text-amber-400 font-semibold">← {t('nav.home')}</Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-8">
        {referralSent && (
          <div className="p-4 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-xl text-xs flex items-center space-x-2 font-bold">
            <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
            <span>Legal Aid Referral successfully submitted to DLSA Secretary for panel advocate allocation!</span>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Active Referred Beneficiaries</span>
            <p className="text-2xl font-extrabold text-white">3 Undertrials</p>
            <span className="text-xs text-rose-400">Indigent Legal Aid Assistance</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Family Surety Assistance</span>
            <p className="text-2xl font-extrabold text-emerald-400">2 Verified</p>
            <span className="text-xs text-slate-400">Form 45 BNSS Guidance</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">DLSA Coordination</span>
            <p className="text-2xl font-extrabold text-white">Active</p>
            <span className="text-xs text-slate-400">Chennai District Legal Aid</span>
          </div>
        </div>

        {/* Referrals List */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white flex items-center space-x-2">
              <Users className="w-5 h-5 text-rose-400" />
              <span>{t('ngo.referrals')}</span>
            </h2>
            <button
              onClick={handleSendReferral}
              className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-lg text-xs flex items-center space-x-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Submit New Legal Aid Referral</span>
            </button>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4 shadow-xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div className="space-y-1">
                <span className="px-2 py-0.5 bg-rose-500/20 text-rose-400 border border-rose-500/30 text-xs font-semibold rounded">
                  REFERRAL IN PROGRESS
                </span>
                <h3 className="text-lg font-bold text-white">Undertrial: Selvam M.</h3>
                <p className="text-xs text-slate-400">
                  Custody: Central Prison Puzhal I • Family Contacted: Kavitha S. (Wife)
                </p>
              </div>

              <button
                onClick={handleSendReferral}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-rose-400 border border-slate-700 font-bold rounded-lg text-xs flex items-center justify-center space-x-1.5 shrink-0"
              >
                <Send className="w-4 h-4" />
                <span>Re-send DLSA Status Query</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg">
                <span className="text-slate-500 block">Indigent Status</span>
                <span className="font-bold text-emerald-400">Verified Free Legal Aid Eligible</span>
              </div>
              <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg">
                <span className="text-slate-500 block">Assigned PLV</span>
                <span className="font-bold text-amber-400">Meenakshi Sundaram (PLV)</span>
              </div>
              <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg">
                <span className="text-slate-500 block">Surety Certificate</span>
                <span className="font-bold text-slate-300">Revenue Inspector Pending</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
