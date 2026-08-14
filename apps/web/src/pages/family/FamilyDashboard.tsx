import React from 'react';
import { Banner } from '@urimai-kaavalan/ui';
import { Scale, FileText, Calendar, ShieldCheck, UserCheck, Bell, ChevronRight, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

export const FamilyDashboard: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
      <Banner message="DEMONSTRATION ENVIRONMENT — SYNTHETIC DATA — NOT A REAL CASE" type="demo" />

      {/* Header */}
      <div className="bg-slate-900 border-b border-slate-800 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 px-2.5 py-0.5 bg-amber-500/10 border border-amber-500/30 rounded text-xs font-semibold text-amber-400 mb-2">
              <Scale className="w-3.5 h-3.5" />
              <span>FAMILY LEGAL ASSISTANCE PORTAL</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">Welcome, Kavitha S.</h1>
            <p className="text-xs text-slate-400 font-tamil">வணக்கம் — உங்கள் வழக்குகளின் தற்போதைய நிலை</p>
          </div>

          <div className="flex items-center space-x-3">
            <Link
              to="/family/notifications"
              className="p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg flex items-center space-x-2 text-xs font-semibold"
            >
              <Bell className="w-4 h-4 text-amber-400" />
              <span>Notifications (2)</span>
            </Link>
            <Link
              to="/family/legal-rights"
              className="p-2.5 bg-amber-600 hover:bg-amber-500 text-slate-950 rounded-lg flex items-center space-x-2 text-xs font-bold"
            >
              <BookOpen className="w-4 h-4" />
              <span>Know Your Rights</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-8">
        {/* Quick Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Active Case</span>
            <p className="text-lg font-bold text-white">Crl.OP/2026/1029</p>
            <span className="inline-block px-2 py-0.5 bg-amber-500/20 text-amber-400 border border-amber-500/30 text-xs rounded font-medium">
              Bail Application Filed
            </span>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Next Hearing</span>
            <p className="text-lg font-bold text-white">20th Aug 2026</p>
            <span className="text-xs text-slate-400 flex items-center space-x-1">
              <Calendar className="w-3.5 h-3.5 text-amber-400" />
              <span>Sessions Court Hall No. 4</span>
            </span>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Assigned Advocate</span>
            <p className="text-lg font-bold text-white">Adv. R. Ramanathan</p>
            <span className="text-xs text-emerald-400 flex items-center space-x-1 font-medium">
              <UserCheck className="w-3.5 h-3.5" />
              <span>DLSA Panel Advocate</span>
            </span>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Legal Aid Status</span>
            <p className="text-lg font-bold text-emerald-400">Free Counsel Provided</p>
            <span className="text-xs text-slate-400">DLSA Chennai Clinic</span>
          </div>
        </div>

        {/* Case Cards Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">My Family Cases</h2>
            <Link to="/family/cases" className="text-xs text-amber-400 hover:text-amber-300 font-semibold flex items-center space-x-1">
              <span>View All Cases</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs font-mono text-amber-400">CASE REF: Crl.OP/2026/1029</span>
                <h3 className="text-lg font-bold text-white">State vs Murugan S.</h3>
                <p className="text-xs text-slate-400">FIR No: FIR-2026-00421 • B-1 North Beach PS, Chennai</p>
              </div>

              <Link
                to="/family/cases/demo-case-id"
                className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold rounded-lg text-xs transition-colors flex items-center justify-center space-x-1.5 w-fit"
              >
                <span>Open Full Case Timeline</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Stage Progress Bar */}
            <div className="space-y-2">
              <span className="text-xs font-semibold text-slate-300">Case Stage Timeline Progress:</span>
              <div className="grid grid-cols-5 gap-2 text-center text-xs font-semibold">
                <div className="p-2 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded">FIR Registered</div>
                <div className="p-2 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded">Arrest & Remand</div>
                <div className="p-2 bg-amber-500 text-slate-950 rounded font-bold animate-pulse">Bail Petition</div>
                <div className="p-2 bg-slate-800 text-slate-500 border border-slate-700 rounded">Court Hearing</div>
                <div className="p-2 bg-slate-800 text-slate-500 border border-slate-700 rounded">Bail Order</div>
              </div>
            </div>
          </div>
        </div>

        {/* Family Quick Links */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link
            to="/family/documents"
            className="p-5 bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-xl flex items-center space-x-4 transition-all"
          >
            <div className="p-3 bg-blue-500/10 text-blue-400 rounded-lg">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Case Documents Vault</h4>
              <p className="text-xs text-slate-400">View FIR, remand orders, and petitions</p>
            </div>
          </Link>

          <Link
            to="/family/legal-rights"
            className="p-5 bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-xl flex items-center space-x-4 transition-all"
          >
            <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-lg">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Undertrial Legal Rights</h4>
              <p className="text-xs text-slate-400">Simple guide to bail & legal aid rights</p>
            </div>
          </Link>

          <Link
            to="/family/notifications"
            className="p-5 bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-xl flex items-center space-x-4 transition-all"
          >
            <div className="p-3 bg-amber-500/10 text-amber-400 rounded-lg">
              <Bell className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Case Hearing Alerts</h4>
              <p className="text-xs text-slate-400">Stay updated on court dates</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};
