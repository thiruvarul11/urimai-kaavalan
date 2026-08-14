import React from 'react';
import { Banner } from '@urimai-kaavalan/ui';
import { Link } from 'react-router-dom';
import { Scale, Calendar, FileText, User, ShieldCheck, CheckCircle2, Clock } from 'lucide-react';

export const FamilyCaseDetail: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
      <Banner message="DEMONSTRATION ENVIRONMENT — SYNTHETIC DATA — NOT A REAL CASE" type="demo" />

      {/* Header */}
      <div className="bg-slate-900 border-b border-slate-800 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 mb-1">
              <span className="px-2.5 py-0.5 bg-amber-500/20 text-amber-400 border border-amber-500/30 text-xs font-semibold rounded">
                Bail Petition Submitted
              </span>
              <span className="text-xs font-mono text-slate-400">Ref No: Crl.OP/2026/1029</span>
            </div>
            <h1 className="text-2xl font-bold text-white">Case Detail: State vs Murugan S.</h1>
            <p className="text-xs text-slate-400 font-tamil">வழக்கு விவரங்கள் மற்றும் நிகழ்வு காலக்கோடு</p>
          </div>

          <Link to="/family/cases" className="text-xs text-amber-400 hover:text-amber-300 font-semibold">
            ← Back to Cases
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column — Timeline & Overview */}
        <div className="lg:col-span-8 space-y-6">
          {/* Overview Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
            <h2 className="text-base font-bold text-white flex items-center space-x-2">
              <Scale className="w-5 h-5 text-amber-400" />
              <span>Case Overview</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-3 bg-slate-950 rounded-lg border border-slate-800">
                <span className="text-slate-500 block">Accused Person</span>
                <span className="font-bold text-white text-sm">Murugan S. (Age 29)</span>
              </div>

              <div className="p-3 bg-slate-950 rounded-lg border border-slate-800">
                <span className="text-slate-500 block">FIR Reference</span>
                <span className="font-bold text-white text-sm">FIR-2026-00421</span>
              </div>

              <div className="p-3 bg-slate-950 rounded-lg border border-slate-800">
                <span className="text-slate-500 block">Police Station</span>
                <span className="font-bold text-white text-sm">B-1 North Beach PS, Chennai</span>
              </div>

              <div className="p-3 bg-slate-950 rounded-lg border border-slate-800">
                <span className="text-slate-500 block">Current Facility</span>
                <span className="font-bold text-white text-sm">Central Prison Puzhal I</span>
              </div>
            </div>
          </div>

          {/* Timeline Events */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-6">
            <h2 className="text-base font-bold text-white flex items-center space-x-2">
              <Clock className="w-5 h-5 text-amber-400" />
              <span>Verified Case Event Timeline</span>
            </h2>

            <div className="relative border-l-2 border-slate-800 ml-4 space-y-6 pl-6">
              <div className="relative">
                <div className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-emerald-500 ring-4 ring-slate-900" />
                <span className="text-xs font-mono text-emerald-400">18 JUL 2026</span>
                <h3 className="text-sm font-bold text-white">FIR Registered & Remand</h3>
                <p className="text-xs text-slate-400">FIR-2026-00421 registered at B-1 North Beach PS under Sec 379 IPC / 303 BNS.</p>
              </div>

              <div className="relative">
                <div className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-emerald-500 ring-4 ring-slate-900" />
                <span className="text-xs font-mono text-emerald-400">19 JUL 2026</span>
                <h3 className="text-sm font-bold text-white">Judicial Custody Remand</h3>
                <p className="text-xs text-slate-400">Remanded to Central Prison Puzhal I by Judicial Magistrate.</p>
              </div>

              <div className="relative">
                <div className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-amber-500 ring-4 ring-slate-900 animate-pulse" />
                <span className="text-xs font-mono text-amber-400">05 AUG 2026</span>
                <h3 className="text-sm font-bold text-white">DLSA Bail Petition Filed</h3>
                <p className="text-xs text-slate-400">Legal Aid Panel Advocate R. Ramanathan drafted and filed bail petition before Principal Sessions Court.</p>
              </div>

              <div className="relative">
                <div className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-slate-700 ring-4 ring-slate-900" />
                <span className="text-xs font-mono text-slate-400">20 AUG 2026 (UPCOMING)</span>
                <h3 className="text-sm font-bold text-slate-300">Bail Hearing Scheduled</h3>
                <p className="text-xs text-slate-400">Scheduled for arguments in Court Hall No. 4, Principal Sessions Court, Chennai.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column — Assigned Advocate & DLSA */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Assigned Advocate</h3>

            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-amber-600/20 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold">
                RR
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Adv. R. Ramanathan</h4>
                <p className="text-xs text-slate-400">DLSA Panel Advocate (TN/1482/2012)</p>
              </div>
            </div>

            <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-1 text-xs">
              <span className="text-slate-400 block">Contact Phone:</span>
              <span className="font-semibold text-amber-400">+91 98401 23456</span>
              <p className="text-[11px] text-slate-500 pt-1">DLSA Legal Aid Defense Counsel System (LADCS)</p>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-3">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Helpful Documents</h3>
            <div className="space-y-2 text-xs">
              <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 flex items-center justify-between">
                <span className="text-slate-300 font-medium">FIR Copy (FIR-2026-00421)</span>
                <span className="text-amber-400 text-xs font-semibold">PDF</span>
              </div>
              <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 flex items-center justify-between">
                <span className="text-slate-300 font-medium">Remand Order Sheet</span>
                <span className="text-amber-400 text-xs font-semibold">PDF</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
