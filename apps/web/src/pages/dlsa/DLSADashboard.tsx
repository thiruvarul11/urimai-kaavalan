import React from 'react';
import { Banner } from '@urimai-kaavalan/ui';
import { Link } from 'react-router-dom';
import { Scale, Users, UserPlus, AlertCircle, FileCheck, ChevronRight, Filter } from 'lucide-react';

export const DLSADashboard: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
      <Banner message="DEMONSTRATION ENVIRONMENT — SYNTHETIC DATA — NOT A REAL CASE" type="demo" />

      {/* Header */}
      <div className="bg-slate-900 border-b border-slate-800 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 px-2.5 py-0.5 bg-amber-500/10 border border-amber-500/30 rounded text-xs font-semibold text-amber-400 mb-2">
              <Scale className="w-3.5 h-3.5" />
              <span>DISTRICT LEGAL SERVICES AUTHORITY (DLSA) GOVERNANCE</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">DLSA Officer Control Desk</h1>
            <p className="text-xs text-slate-400">District Legal Services Authority — Chennai District Headquarters</p>
          </div>

          <div className="flex items-center space-x-3">
            <Link
              to="/dlsa/queue"
              className="px-4 py-2.5 bg-amber-600 hover:bg-amber-500 text-slate-950 rounded-lg text-xs font-bold flex items-center space-x-2 shadow-sm"
            >
              <UserPlus className="w-4 h-4" />
              <span>Assign Advocate / PLV Queue</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-8">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Active Legal Aid Queue</span>
            <p className="text-2xl font-extrabold text-white">12 Cases</p>
            <span className="text-xs text-amber-400">Under Legal Aid Management</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Awaiting Advocate Assignment</span>
            <p className="text-2xl font-extrabold text-amber-400">2 Pending</p>
            <span className="text-xs text-slate-400">Requires Panel Allocation</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Panel Lawyers Active</span>
            <p className="text-2xl font-extrabold text-white">18 Lawyers</p>
            <span className="text-xs text-emerald-400">LADCS Roster</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">PLV Field Desk Active</span>
            <p className="text-2xl font-extrabold text-white">8 PLVs</p>
            <span className="text-xs text-slate-400">Prison & Station Coverage</span>
          </div>
        </div>

        {/* Action Queue Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">Legal Aid Intake & Assignment Management</h2>
            <Link to="/dlsa/queue" className="text-xs text-amber-400 font-semibold">View Full Queue →</Link>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-semibold rounded">
                ADVOCATE ASSIGNED
              </span>
              <h3 className="text-lg font-bold text-white">Case Crl.OP/2026/1029 (State vs Murugan S.)</h3>
              <p className="text-xs text-slate-400">
                Assigned Panel Lawyer: Adv. R. Ramanathan • Assigned PLV: Meenakshi Sundaram • Status: Bail Petition Active
              </p>
            </div>

            <Link
              to="/dlsa/cases/demo-case-id"
              className="px-4 py-2 bg-amber-600 text-slate-950 font-bold text-xs rounded flex items-center justify-center space-x-1"
            >
              <span>Manage Assignment</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
