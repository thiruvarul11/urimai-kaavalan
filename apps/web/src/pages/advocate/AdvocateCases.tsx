import React from 'react';
import { Banner } from '@urimai-kaavalan/ui';
import { Link } from 'react-router-dom';
import { ChevronRight, Calendar, Scale } from 'lucide-react';

export const AdvocateCases: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
      <Banner message="DEMONSTRATION ENVIRONMENT — SYNTHETIC DATA — NOT A REAL CASE" type="demo" />

      <div className="bg-slate-900 border-b border-slate-800 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Assigned Legal Aid Cases</h1>
            <p className="text-xs text-slate-400">DLSA Panel Advocate Assignment Queue</p>
          </div>
          <Link to="/advocate/dashboard" className="text-xs text-amber-400 font-semibold">← Return to Dashboard</Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-4">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <span className="px-2 py-0.5 bg-amber-500/20 text-amber-400 border border-amber-500/30 text-xs font-semibold rounded">
                Bail Application Submitted
              </span>
              <span className="text-xs font-mono text-slate-400">Ref: Crl.OP/2026/1029</span>
            </div>
            <h2 className="text-xl font-bold text-white">State vs Murugan S.</h2>
            <p className="text-xs text-slate-400">
              Accused: Murugan S. • Custody No: PRISON-PUZHAL-2026-0891 • B-1 North Beach PS
            </p>
          </div>

          <Link
            to="/advocate/cases/demo-case-id"
            className="px-5 py-2.5 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold rounded-lg text-xs transition-colors flex items-center justify-center space-x-2 shrink-0"
          >
            <span>Open Case Workspace</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
