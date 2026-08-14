import React from 'react';
import { Banner } from '@urimai-kaavalan/ui';
import { Link } from 'react-router-dom';
import { ClipboardCheck, UserCheck, ShieldAlert } from 'lucide-react';

export const PLVCaseDetail: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
      <Banner message="DEMONSTRATION ENVIRONMENT — SYNTHETIC DATA — NOT A REAL CASE" type="demo" />
      <div className="bg-slate-900 border-b border-slate-800 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-bold text-white">PLV Field Intake Details</h1>
          <Link to="/plv/cases" className="text-xs text-amber-400 font-semibold">← Back</Link>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-4">
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-xl space-y-4 text-xs">
          <h2 className="text-base font-bold text-white">Field Verification Notes for Murugan S.</h2>
          <div className="p-3 bg-slate-950 rounded border border-slate-800 space-y-1">
            <span className="text-slate-500 block">PLV Notes:</span>
            <p className="text-slate-300">
              Visited Central Prison Puzhal I on 21 July 2026. Prisoner Murugan S. expressed inability to engage a private advocate. Verified family address in Chennai. Submitted legal aid request to DLSA Secretary.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
