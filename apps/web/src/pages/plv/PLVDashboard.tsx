import React from 'react';
import { Banner } from '@urimai-kaavalan/ui';
import { Link } from 'react-router-dom';
import { Scale, Users, ClipboardCheck, AlertTriangle, ChevronRight, Plus } from 'lucide-react';

export const PLVDashboard: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
      <Banner message="DEMONSTRATION ENVIRONMENT — SYNTHETIC DATA — NOT A REAL CASE" type="demo" />

      {/* Header */}
      <div className="bg-slate-900 border-b border-slate-800 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 px-2.5 py-0.5 bg-amber-500/10 border border-amber-500/30 rounded text-xs font-semibold text-amber-400 mb-2">
              <Scale className="w-3.5 h-3.5" />
              <span>PARALEGAL VOLUNTEER (PLV) FIELD DESK</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">Welcome, Meenakshi Sundaram (PLV)</h1>
            <p className="text-xs text-slate-400">Badge: PLV-CHN-2024-042 • Area: Central Prison Puzhal & North Beach PS</p>
          </div>

          <Link
            to="/plv/verification"
            className="px-4 py-2.5 bg-amber-600 hover:bg-amber-500 text-slate-950 rounded-lg text-xs font-bold flex items-center space-x-2 shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span>New Field Verification Form</span>
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-8">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Assigned Field Intake</span>
            <p className="text-2xl font-extrabold text-white">2 Assigned</p>
            <span className="text-xs text-amber-400">Undertrial Survey Queue</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Family Contacts Verified</span>
            <p className="text-2xl font-extrabold text-emerald-400">1 Completed</p>
            <span className="text-xs text-slate-400">Kavitha S. (Verified)</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">DLSA Escalations</span>
            <p className="text-2xl font-extrabold text-white">1 Escalated</p>
            <span className="text-xs text-slate-400">Panel Advocate Assigned</span>
          </div>
        </div>

        {/* Assigned Queue */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">Assigned Field Verification Queue</h2>
            <Link to="/plv/cases" className="text-xs text-amber-400 font-semibold">View All →</Link>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-semibold rounded">
                FAMILY VERIFIED
              </span>
              <h3 className="text-lg font-bold text-white">Prisoner Intake: Murugan S.</h3>
              <p className="text-xs text-slate-400">
                Puzhal Prison Custody No: PRISON-PUZHAL-2026-0891 • Family: Kavitha S. (+91 98765 43210)
              </p>
            </div>

            <Link
              to="/plv/cases/demo-case-id"
              className="px-4 py-2 bg-amber-600 text-slate-950 font-bold rounded-lg text-xs flex items-center justify-center space-x-1"
            >
              <span>View Survey & Notes</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
