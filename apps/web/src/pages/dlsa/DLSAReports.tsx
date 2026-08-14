import React from 'react';
import { Banner } from '@urimai-kaavalan/ui';
import { Link } from 'react-router-dom';
import { BarChart3, Download } from 'lucide-react';

export const DLSAReports: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
      <Banner message="DEMONSTRATION ENVIRONMENT — SYNTHETIC DATA — NOT A REAL CASE" type="demo" />
      <div className="bg-slate-900 border-b border-slate-800 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-bold text-white">DLSA Undertrial & Bail Analytics Reports</h1>
          <Link to="/dlsa/dashboard" className="text-xs text-amber-400 font-semibold">← Return to Dashboard</Link>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-4 text-xs">
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-xl space-y-3">
          <h2 className="text-sm font-bold text-white">Quarterly Undertrial Legal Aid Coverage Summary</h2>
          <p className="text-slate-400">Total Legal Aid Requests: 42 • Advocates Allocated: 38 • Statutory Bail Granted: 19</p>
          <button className="px-4 py-2 bg-slate-800 text-amber-400 border border-slate-700 font-bold rounded flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Export Institutional Report (PDF)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
