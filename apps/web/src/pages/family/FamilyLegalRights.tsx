import React from 'react';
import { Banner } from '@urimai-kaavalan/ui';
import { Link } from 'react-router-dom';
import { ShieldCheck, BookOpen, Scale, HelpCircle } from 'lucide-react';

export const FamilyLegalRights: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
      <Banner message="DEMONSTRATION ENVIRONMENT — SYNTHETIC DATA — NOT A REAL CASE" type="demo" />

      <div className="bg-slate-900 border-b border-slate-800 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Know Your Legal Aid & Undertrial Rights</h1>
            <p className="text-xs text-slate-400 font-tamil">சட்ட உதவி மற்றும் விசாரணை கைதிகளின் உரிமைகள்</p>
          </div>
          <Link to="/family/dashboard" className="text-xs text-amber-400 font-semibold">← Return to Dashboard</Link>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-6">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
          <div className="flex items-center space-x-3 text-amber-400">
            <ShieldCheck className="w-6 h-6" />
            <h2 className="text-lg font-bold text-white">Right to Free Legal Aid (Article 39A)</h2>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Every undertrial prisoner or family member who cannot afford a private lawyer is entitled to free, qualified legal representation through the District Legal Services Authority (DLSA) / Legal Aid Defense Counsel System (LADCS).
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
          <div className="flex items-center space-x-3 text-emerald-400">
            <Scale className="w-6 h-6" />
            <h2 className="text-lg font-bold text-white">Statutory Bail Timelines (Sec 187 BNSS / 167 CrPC)</h2>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            If the investigating police fail to file a chargesheet within 60 days (or 90 days for offenses punishable by death or imprisonment exceeding 10 years), the undertrial prisoner has an indefeasible statutory right to default bail.
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
          <div className="flex items-center space-x-3 text-blue-400">
            <BookOpen className="w-6 h-6" />
            <h2 className="text-lg font-bold text-white">Maximum Undertrial Custody Limit (Sec 479 BNSS / 436A CrPC)</h2>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Under Section 479 of the Bharatiya Nagarik Suraksha Sanhita (BNSS) 2023, a first-time offender who has completed one-third of the maximum sentence for the offense shall be released on personal bond by the Court.
          </p>
        </div>
      </div>
    </div>
  );
};
