import React from 'react';
import { Banner } from '@urimai-kaavalan/ui';
import { Link } from 'react-router-dom';
import { Scale, Calendar, FileText, Clock, UserCheck, ShieldAlert } from 'lucide-react';

export const AdvocateCaseDetail: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
      <Banner message="DEMONSTRATION ENVIRONMENT — SYNTHETIC DATA — NOT A REAL CASE" type="demo" />

      {/* Header */}
      <div className="bg-slate-900 border-b border-slate-800 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 mb-1">
              <span className="px-2.5 py-0.5 bg-amber-500/20 text-amber-400 border border-amber-500/30 text-xs font-semibold rounded">
                Bail Petition Active
              </span>
              <span className="text-xs font-mono text-slate-400">Ref: Crl.OP/2026/1029</span>
            </div>
            <h1 className="text-2xl font-bold text-white">Advocate Case Workspace: State vs Murugan S.</h1>
            <p className="text-xs text-slate-400">Accused: Murugan S. (Puzhal I Remand) • Assigned via DLSA Chennai</p>
          </div>

          <Link to="/advocate/cases" className="text-xs text-amber-400 hover:text-amber-300 font-semibold">
            ← Back to Cases List
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-6">
          {/* Metadata Cards */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
            <h2 className="text-base font-bold text-white flex items-center space-x-2">
              <Scale className="w-5 h-5 text-amber-400" />
              <span>FIR & Remand Metadata</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="p-3 bg-slate-950 rounded-lg border border-slate-800">
                <span className="text-slate-500 block">FIR Number</span>
                <span className="font-bold text-white">FIR-2026-00421</span>
              </div>
              <div className="p-3 bg-slate-950 rounded-lg border border-slate-800">
                <span className="text-slate-500 block">Police Station</span>
                <span className="font-bold text-white">B-1 North Beach PS</span>
              </div>
              <div className="p-3 bg-slate-950 rounded-lg border border-slate-800">
                <span className="text-slate-500 block">Acts & Sections</span>
                <span className="font-bold text-white">Sec 379 IPC / 303 BNS</span>
              </div>
              <div className="p-3 bg-slate-950 rounded-lg border border-slate-800">
                <span className="text-slate-500 block">Arrest Date</span>
                <span className="font-bold text-white">18 July 2026</span>
              </div>
              <div className="p-3 bg-slate-950 rounded-lg border border-slate-800">
                <span className="text-slate-500 block">Custody Duration</span>
                <span className="font-bold text-amber-400">27 Days Remand</span>
              </div>
              <div className="p-3 bg-slate-950 rounded-lg border border-slate-800">
                <span className="text-slate-500 block">60-Day Chargesheet Deadline</span>
                <span className="font-bold text-emerald-400">16 Sept 2026</span>
              </div>
            </div>
          </div>

          {/* Timeline Events */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-6">
            <h2 className="text-base font-bold text-white flex items-center space-x-2">
              <Clock className="w-5 h-5 text-amber-400" />
              <span>Procedural Case Events</span>
            </h2>

            <div className="relative border-l-2 border-slate-800 ml-4 space-y-6 pl-6 text-xs">
              <div>
                <span className="font-mono text-emerald-400">18 JUL 2026</span>
                <h3 className="font-bold text-white">FIR Registered & Detention</h3>
                <p className="text-slate-400">FIR-2026-00421 registered at B-1 North Beach PS.</p>
              </div>

              <div>
                <span className="font-mono text-emerald-400">19 JUL 2026</span>
                <h3 className="font-bold text-white">Magistrate Remand Order</h3>
                <p className="text-slate-400">Remanded to judicial custody at Central Prison Puzhal I.</p>
              </div>

              <div>
                <span className="font-mono text-amber-400">05 AUG 2026</span>
                <h3 className="font-bold text-white">Legal Aid Bail Petition Drafted</h3>
                <p className="text-slate-400">Bail application drafted and filed before Principal Sessions Court.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-3 text-xs">
            <h3 className="font-bold text-white uppercase tracking-wider">Family Contacts</h3>
            <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg space-y-1">
              <span className="text-slate-400 block">Kavitha S. (Wife)</span>
              <span className="font-bold text-amber-400">+91 98765 43210</span>
              <p className="text-[11px] text-slate-500">Verified Contact</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
