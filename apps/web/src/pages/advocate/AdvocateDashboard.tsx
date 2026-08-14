import React from 'react';
import { Banner } from '@urimai-kaavalan/ui';
import { Link } from 'react-router-dom';
import { Scale, Briefcase, Calendar, AlertCircle, FileText, ChevronRight, UserCheck } from 'lucide-react';

export const AdvocateDashboard: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
      <Banner message="DEMONSTRATION ENVIRONMENT — SYNTHETIC DATA — NOT A REAL CASE" type="demo" />

      {/* Header */}
      <div className="bg-slate-900 border-b border-slate-800 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 px-2.5 py-0.5 bg-amber-500/10 border border-amber-500/30 rounded text-xs font-semibold text-amber-400 mb-2">
              <Scale className="w-3.5 h-3.5" />
              <span>LEGAL AID DEFENSE COUNSEL SYSTEM (LADCS)</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">Advocate Workspace — Adv. R. Ramanathan</h1>
            <p className="text-xs text-slate-400">DLSA Panel Advocate • Bar Council No: TN/1482/2012</p>
          </div>

          <div className="flex items-center space-x-3">
            <Link
              to="/advocate/hearings"
              className="px-4 py-2.5 bg-amber-600 hover:bg-amber-500 text-slate-950 rounded-lg text-xs font-bold flex items-center space-x-2 shadow-sm"
            >
              <Calendar className="w-4 h-4" />
              <span>Upcoming Hearings (1)</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Assigned Cases</span>
            <p className="text-2xl font-extrabold text-white">3 Active</p>
            <span className="text-xs text-amber-400">DLSA Legal Aid Cases</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Statutory Bail Eligible</span>
            <p className="text-2xl font-extrabold text-emerald-400">1 Case</p>
            <span className="text-xs text-slate-400">Sec 187 BNSS / 167 CrPC</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Pending Court Hearings</span>
            <p className="text-2xl font-extrabold text-white">1 Scheduled</p>
            <span className="text-xs text-slate-400">20th Aug 2026 (Sessions)</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">PLV Field Surveys</span>
            <p className="text-2xl font-extrabold text-white">2 Completed</p>
            <span className="text-xs text-slate-400">Puzhal Prison Intake</span>
          </div>
        </div>

        {/* Active Cases Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">DLSA Assigned Legal Aid Cases</h2>
            <Link to="/advocate/cases" className="text-xs text-amber-400 hover:text-amber-300 font-semibold flex items-center space-x-1">
              <span>View All Assigned Cases</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-0.5 bg-amber-500/20 text-amber-400 border border-amber-500/30 text-xs font-semibold rounded">
                    BAIL PETITION FILED
                  </span>
                  <span className="text-xs font-mono text-slate-400">Crl.OP/2026/1029</span>
                </div>
                <h3 className="text-lg font-bold text-white">State vs Murugan S.</h3>
                <p className="text-xs text-slate-400">
                  FIR-2026-00421 • B-1 North Beach PS • Sec 379 IPC / 303 BNS • Accused: Murugan S. (Puzhal I Custody)
                </p>
              </div>

              <Link
                to="/advocate/cases/demo-case-id"
                className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold rounded-lg text-xs transition-colors flex items-center justify-center space-x-1.5 shrink-0"
              >
                <span>Open Case Workspace</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg">
                <span className="text-slate-500 block">Arrest Date</span>
                <span className="font-bold text-white">18 July 2026</span>
              </div>

              <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg">
                <span className="text-slate-500 block">Chargesheet Due Date</span>
                <span className="font-bold text-amber-400">16 Sept 2026 (60 Days)</span>
              </div>

              <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg">
                <span className="text-slate-500 block">Next Court Hearing</span>
                <span className="font-bold text-emerald-400">20 Aug 2026 (Court Hall 4)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
