import React from 'react';
import { Banner } from '@urimai-kaavalan/ui';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export const PLVCases: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
      <Banner message="DEMONSTRATION ENVIRONMENT — SYNTHETIC DATA — NOT A REAL CASE" type="demo" />
      <div className="bg-slate-900 border-b border-slate-800 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-bold text-white">PLV Field Surveys</h1>
          <Link to="/plv/dashboard" className="text-xs text-amber-400 font-semibold">← Return to Dashboard</Link>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-4">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-white">Murugan S. (Puzhal Custody)</h2>
            <p className="text-xs text-slate-400">Ref: Crl.OP/2026/1029 • Family Contact Verified</p>
          </div>
          <Link to="/plv/cases/demo-case-id" className="px-4 py-2 bg-amber-600 text-slate-950 font-bold text-xs rounded">
            Details →
          </Link>
        </div>
      </div>
    </div>
  );
};
