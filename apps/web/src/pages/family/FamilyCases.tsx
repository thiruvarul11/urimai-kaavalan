import React from 'react';
import { Banner } from '@urimai-kaavalan/ui';
import { Link } from 'react-router-dom';
import { Scale, ChevronRight, FileText, Calendar } from 'lucide-react';

export const FamilyCases: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
      <Banner message="DEMONSTRATION ENVIRONMENT — SYNTHETIC DATA — NOT A REAL CASE" type="demo" />

      <div className="bg-slate-900 border-b border-slate-800 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Family Cases List</h1>
            <p className="text-xs text-slate-400 font-tamil">உங்கள் குடும்பத்தின் வழக்கு விவரங்கள்</p>
          </div>
          <Link to="/family/dashboard" className="text-xs text-amber-400 hover:text-amber-300 font-semibold">
            ← Return to Dashboard
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-4">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <span className="px-2 py-0.5 bg-amber-500/20 text-amber-400 border border-amber-500/30 text-xs font-semibold rounded">
                Bail Application Pending
              </span>
              <span className="text-xs font-mono text-slate-400">Ref: Crl.OP/2026/1029</span>
            </div>
            <h2 className="text-xl font-bold text-white">State vs Murugan S.</h2>
            <p className="text-xs text-slate-400">
              FIR-2026-00421 • B-1 North Beach PS, Chennai • Section 379 IPC / 303 BNS
            </p>
            <div className="flex flex-wrap gap-4 text-xs text-slate-400 pt-2">
              <span className="flex items-center space-x-1">
                <Calendar className="w-3.5 h-3.5 text-amber-400" />
                <span>Next Hearing: 20 Aug 2026</span>
              </span>
              <span className="flex items-center space-x-1">
                <Scale className="w-3.5 h-3.5 text-amber-400" />
                <span>Court: Sessions Court Hall 4</span>
              </span>
              <span className="flex items-center space-x-1">
                <FileText className="w-3.5 h-3.5 text-emerald-400" />
                <span>Assigned Advocate: Adv. R. Ramanathan</span>
              </span>
            </div>
          </div>

          <Link
            to="/family/cases/demo-case-id"
            className="px-5 py-2.5 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold rounded-lg text-xs transition-colors flex items-center justify-center space-x-2 shrink-0"
          >
            <span>View Timeline & Details</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
