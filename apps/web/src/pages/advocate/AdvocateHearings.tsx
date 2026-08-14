import React from 'react';
import { Banner } from '@urimai-kaavalan/ui';
import { Link } from 'react-router-dom';
import { Calendar, Scale, Clock } from 'lucide-react';

export const AdvocateHearings: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
      <Banner message="DEMONSTRATION ENVIRONMENT — SYNTHETIC DATA — NOT A REAL CASE" type="demo" />

      <div className="bg-slate-900 border-b border-slate-800 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Court Hearing Schedule</h1>
            <p className="text-xs text-slate-400">Scheduled Bail Applications & Cause List</p>
          </div>
          <Link to="/advocate/dashboard" className="text-xs text-amber-400 font-semibold">← Return to Dashboard</Link>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-4">
        <div className="p-5 bg-slate-900 border border-slate-800 rounded-xl space-y-3">
          <div className="flex items-center justify-between">
            <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-semibold rounded">
              SCHEDULED
            </span>
            <span className="text-xs font-mono text-amber-400">20 AUG 2026 • 10:30 AM</span>
          </div>

          <h2 className="text-lg font-bold text-white">State vs Murugan S. (Crl.OP/2026/1029)</h2>
          <p className="text-xs text-slate-300">
            Bail Application Arguments before Principal Sessions Judge • Court Hall No. 4, High Court Buildings, Chennai.
          </p>

          <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <span>Accused: Murugan S. (Puzhal I Custody)</span>
            <Link to="/advocate/cases/demo-case-id" className="text-amber-400 font-semibold">View Case File →</Link>
          </div>
        </div>
      </div>
    </div>
  );
};
