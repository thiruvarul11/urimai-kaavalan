import React from 'react';
import { Banner } from '@urimai-kaavalan/ui';
import { Link } from 'react-router-dom';
import { Scale, UserCheck } from 'lucide-react';

export const DLSACaseDetail: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
      <Banner message="DEMONSTRATION ENVIRONMENT — SYNTHETIC DATA — NOT A REAL CASE" type="demo" />
      <div className="bg-slate-900 border-b border-slate-800 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-bold text-white">DLSA Case Governance View</h1>
          <Link to="/dlsa/queue" className="text-xs text-amber-400 font-semibold">← Back to Queue</Link>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-4 text-xs">
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-xl space-y-3">
          <h2 className="text-base font-bold text-white">Case Reference: Crl.OP/2026/1029</h2>
          <p className="text-slate-400">Assigned Advocate: Adv. R. Ramanathan (TN/1482/2012)</p>
          <p className="text-slate-400">Assigned PLV: Meenakshi Sundaram (PLV-CHN-2024-042)</p>
        </div>
      </div>
    </div>
  );
};
