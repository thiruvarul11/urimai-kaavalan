import React, { useState } from 'react';
import { Banner } from '@urimai-kaavalan/ui';
import { Scale, FileText, Calendar, ShieldCheck, UserCheck, Bell, ChevronRight, BookOpen, Mic, Plus, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { VoiceAssistantModal } from '../../components/VoiceAssistantModal';
import { OfflineIntakeModal } from '../../components/OfflineIntakeModal';
import { BailBondNavigator } from '../../components/BailBondNavigator';
import { BailEligibilityCard } from '../../components/BailEligibilityCard';
import { BailAssessmentResult } from '@urimai-kaavalan/types';

export const FamilyDashboard: React.FC = () => {
  const { t } = useLanguage();
  const [isVoiceOpen, setIsVoiceOpen] = useState(false);
  const [isOfflineOpen, setIsOfflineOpen] = useState(false);

  const sampleAssessment: BailAssessmentResult = {
    id: 'eval-demo-1',
    caseId: 'demo-case-id',
    eligibilityStatus: 'ELIGIBLE',
    confidenceBand: 'HIGH',
    confidenceScore: 0.95,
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

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
      <Banner message="DEMONSTRATION ENVIRONMENT — SYNTHETIC DATA — NOT A REAL CASE" type="demo" />

      {/* Header */}
      <div className="bg-slate-900 border-b border-slate-800 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 px-2.5 py-0.5 bg-amber-500/10 border border-amber-500/30 rounded text-xs font-semibold text-amber-400 mb-2">
              <Scale className="w-3.5 h-3.5" />
              <span>FAMILY LEGAL ASSISTANCE PORTAL</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">{t('family.welcome')}: Kavitha S.</h1>
            <p className="text-xs text-slate-400 font-tamil">வணக்கம் — உங்கள் வழக்குகளின் தற்போதைய நிலை</p>
          </div>

          {/* Low Literacy / Quick Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
            <button
              onClick={() => setIsVoiceOpen(true)}
              className="px-4 py-2.5 bg-amber-600 hover:bg-amber-500 text-slate-950 rounded-xl flex items-center space-x-2 shadow-lg transition-all"
            >
              <Mic className="w-4 h-4" />
              <span>{t('voice.title')}</span>
            </button>

            <button
              onClick={() => setIsOfflineOpen(true)}
              className="px-3.5 py-2.5 bg-slate-800 hover:bg-slate-700 text-amber-400 border border-slate-700 rounded-xl flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>Register New Intake</span>
            </button>

            <Link
              to="/family/notifications"
              className="p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl flex items-center space-x-2"
            >
              <Bell className="w-4 h-4 text-amber-400" />
              <span>Alerts (2)</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-8">
        {/* Quick Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Active Case</span>
            <p className="text-lg font-bold text-white">Crl.OP/2026/1029</p>
            <span className="inline-block px-2 py-0.5 bg-amber-500/20 text-amber-400 border border-amber-500/30 text-xs rounded font-medium">
              Bail Application Filed
            </span>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Next Hearing</span>
            <p className="text-lg font-bold text-white">20th Aug 2026</p>
            <span className="text-xs text-slate-400 flex items-center space-x-1">
              <Calendar className="w-3.5 h-3.5 text-amber-400" />
              <span>Sessions Court Hall No. 4</span>
            </span>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Assigned Advocate</span>
            <p className="text-lg font-bold text-white">Adv. R. Ramanathan</p>
            <span className="text-xs text-emerald-400 flex items-center space-x-1 font-medium">
              <UserCheck className="w-3.5 h-3.5" />
              <span>DLSA Panel Advocate</span>
            </span>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Legal Aid Status</span>
            <p className="text-lg font-bold text-emerald-400">Free Counsel Provided</p>
            <span className="text-xs text-slate-400">DLSA Chennai Clinic</span>
          </div>
        </div>

        {/* Explainable Bail Assessment Preview */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-white flex items-center space-x-2">
            <Shield className="w-5 h-5 text-amber-400" />
            <span>AI-Assisted Bail Eligibility Screening</span>
          </h2>
          <BailEligibilityCard assessment={sampleAssessment} />
        </div>

        {/* Surety & Bail Bond Navigator */}
        <BailBondNavigator />

        {/* Case Cards Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">{t('family.activeCases')}</h2>
            <Link to="/family/cases" className="text-xs text-amber-400 hover:text-amber-300 font-semibold flex items-center space-x-1">
              <span>View All Cases</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs font-mono text-amber-400">CASE REF: Crl.OP/2026/1029</span>
                <h3 className="text-lg font-bold text-white">State vs Murugan S.</h3>
                <p className="text-xs text-slate-400">FIR No: FIR-2026-00421 • B-1 North Beach PS, Chennai</p>
              </div>

              <Link
                to="/family/cases/demo-case-id"
                className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold rounded-lg text-xs transition-colors flex items-center justify-center space-x-1.5 w-fit"
              >
                <span>Open Full Case Timeline</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Stage Progress Bar */}
            <div className="space-y-2">
              <span className="text-xs font-semibold text-slate-300">Case Stage Timeline Progress:</span>
              <div className="grid grid-cols-5 gap-2 text-center text-xs font-semibold">
                <div className="p-2 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded">FIR Registered</div>
                <div className="p-2 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded">Arrest & Remand</div>
                <div className="p-2 bg-amber-500 text-slate-950 rounded font-bold animate-pulse">Bail Petition</div>
                <div className="p-2 bg-slate-800 text-slate-500 border border-slate-700 rounded">Court Hearing</div>
                <div className="p-2 bg-slate-800 text-slate-500 border border-slate-700 rounded">Bail Order</div>
              </div>
            </div>
          </div>
        </div>

        {/* Family Quick Links */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link
            to="/family/documents"
            className="p-5 bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-xl flex items-center space-x-4 transition-all"
          >
            <div className="p-3 bg-blue-500/10 text-blue-400 rounded-lg">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Case Documents Vault</h4>
              <p className="text-xs text-slate-400">View FIR, remand orders, and petitions</p>
            </div>
          </Link>

          <Link
            to="/family/legal-rights"
            className="p-5 bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-xl flex items-center space-x-4 transition-all"
          >
            <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-lg">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">{t('family.legalRights')}</h4>
              <p className="text-xs text-slate-400">Simple guide to bail & legal aid rights</p>
            </div>
          </Link>

          <Link
            to="/family/notifications"
            className="p-5 bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-xl flex items-center space-x-4 transition-all"
          >
            <div className="p-3 bg-amber-500/10 text-amber-400 rounded-lg">
              <Bell className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">{t('family.hearingAlerts')}</h4>
              <p className="text-xs text-slate-400">Stay updated on court dates</p>
            </div>
          </Link>
        </div>
      </div>

      {/* Voice AI & Offline Intake Modals */}
      <VoiceAssistantModal isOpen={isVoiceOpen} onClose={() => setIsVoiceOpen(false)} />
      <OfflineIntakeModal isOpen={isOfflineOpen} onClose={() => setIsOfflineOpen(false)} />
    </div>
  );
};
