import React from 'react';
import { Banner } from '@urimai-kaavalan/ui';
import { Link } from 'react-router-dom';

export const DLSAAssignments: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
      <Banner message="DEMONSTRATION ENVIRONMENT — SYNTHETIC DATA — NOT A REAL CASE" type="demo" />
      <div className="bg-slate-900 border-b border-slate-800 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-bold text-white">Panel Advocate Allocation Roster</h1>
          <Link to="/dlsa/dashboard" className="text-xs text-amber-400 font-semibold">← Return to Dashboard</Link>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-4 text-xs">
        <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-2">
          <h2 className="text-sm font-bold text-white">Adv. R. Ramanathan (Panel Lawyer)</h2>
          <p className="text-slate-400">Specialization: Criminal Law / Statutory Bail • Active Cases: 3</p>
        </div>
      </div>
    </div>
  );
};
