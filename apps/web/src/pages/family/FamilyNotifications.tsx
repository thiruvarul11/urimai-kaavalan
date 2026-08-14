import React from 'react';
import { Banner } from '@urimai-kaavalan/ui';
import { Link } from 'react-router-dom';
import { Bell, Check } from 'lucide-react';

export const FamilyNotifications: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
      <Banner message="DEMONSTRATION ENVIRONMENT — SYNTHETIC DATA — NOT A REAL CASE" type="demo" />

      <div className="bg-slate-900 border-b border-slate-800 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Notifications & Alerts</h1>
            <p className="text-xs text-slate-400 font-tamil">அறிவிப்புகள் மற்றும் நினைவூட்டல்கள்</p>
          </div>
          <Link to="/family/dashboard" className="text-xs text-amber-400 font-semibold">← Return to Dashboard</Link>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-4">
        <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-3">
          <div className="flex items-start space-x-3">
            <div className="p-2 bg-amber-500/20 text-amber-400 rounded-lg shrink-0 mt-0.5">
              <Bell className="w-5 h-5" />
            </div>
            <div className="flex-1 space-y-1">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white">Bail Application Filed</h3>
                <span className="text-[11px] text-slate-500">05 Aug 2026</span>
              </div>
              <p className="text-xs text-slate-300">
                DLSA Panel Advocate R. Ramanathan has submitted the bail petition for Murugan S. before Principal Sessions Court.
              </p>
            </div>
          </div>
        </div>

        <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-3">
          <div className="flex items-start space-x-3">
            <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-lg shrink-0 mt-0.5">
              <Check className="w-5 h-5" />
            </div>
            <div className="flex-1 space-y-1">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white">Legal Aid Counsel Assigned</h3>
                <span className="text-[11px] text-slate-500">22 Jul 2026</span>
              </div>
              <p className="text-xs text-slate-300">
                District Legal Services Authority (DLSA) Chennai has assigned Adv. R. Ramanathan to handle your case free of cost.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
