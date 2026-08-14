import React, { useState } from 'react';
import { Banner } from '@urimai-kaavalan/ui';
import { Link } from 'react-router-dom';
import { Search, Filter, UserCheck, ChevronRight } from 'lucide-react';

export const DLSAQueue: React.FC = () => {
  const [assigned, setAssigned] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
      <Banner message="DEMONSTRATION ENVIRONMENT — SYNTHETIC DATA — NOT A REAL CASE" type="demo" />

      <div className="bg-slate-900 border-b border-slate-800 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">DLSA Case Intake & Assignment Queue</h1>
            <p className="text-xs text-slate-400">Filter, Search, and Allocate Panel Advocates & PLVs</p>
          </div>
          <Link to="/dlsa/dashboard" className="text-xs text-amber-400 font-semibold">← Return to Dashboard</Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-6">
        {/* Queue Items */}
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-xl space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <span className="text-xs font-mono text-amber-400">Ref: Crl.OP/2026/1029</span>
              <h2 className="text-lg font-bold text-white">State vs Murugan S. (FIR No: 421/2026)</h2>
              <p className="text-xs text-slate-400">Sec 379 IPC / 303 BNS • Accused in Puzhal I Custody since 18 July 2026</p>
            </div>

            <button
              onClick={() => setAssigned(!assigned)}
              className="px-4 py-2 bg-amber-600 text-slate-950 font-bold text-xs rounded hover:bg-amber-500 transition-colors"
            >
              {assigned ? 'Reassign Panel Lawyer' : 'Assign Panel Lawyer'}
            </button>
          </div>

          {assigned && (
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded text-emerald-400 text-xs font-semibold">
              ✓ Successfully assigned Adv. R. Ramanathan (LADCS Panel Lawyer) to Case Crl.OP/2026/1029.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
