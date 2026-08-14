import React, { useState } from 'react';
import { Banner } from '@urimai-kaavalan/ui';
import { Link } from 'react-router-dom';
import { Send, CheckCircle2 } from 'lucide-react';

export const PLVVerification: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
      <Banner message="DEMONSTRATION ENVIRONMENT — SYNTHETIC DATA — NOT A REAL CASE" type="demo" />
      <div className="bg-slate-900 border-b border-slate-800 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-bold text-white">PLV Field Intake Form</h1>
          <Link to="/plv/dashboard" className="text-xs text-amber-400 font-semibold">← Return to Dashboard</Link>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-6">
        {submitted ? (
          <div className="p-6 bg-slate-900 border border-emerald-500/30 rounded-xl space-y-3 text-center">
            <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
            <h2 className="text-lg font-bold text-white">Field Verification Submitted</h2>
            <p className="text-xs text-slate-400">Escalation ticket sent to DLSA Legal Aid Officer.</p>
            <button onClick={() => setSubmitted(false)} className="px-4 py-2 bg-slate-800 text-amber-400 text-xs font-bold rounded">
              Submit Another Form
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 bg-slate-900 border border-slate-800 rounded-xl space-y-4 text-xs">
            <h2 className="text-sm font-bold text-white">Undertrial Prisoner Survey Intake</h2>

            <div className="space-y-1">
              <label className="text-slate-300 font-semibold">Prisoner Full Name</label>
              <input required type="text" placeholder="e.g. Selvam M." className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded text-white" />
            </div>

            <div className="space-y-1">
              <label className="text-slate-300 font-semibold">Custody Number / Prison Facility</label>
              <input required type="text" placeholder="e.g. PRISON-PUZHAL-2026-0942" className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded text-white" />
            </div>

            <div className="space-y-1">
              <label className="text-slate-300 font-semibold">PLV Verification Notes</label>
              <textarea rows={3} placeholder="Describe family contact status and indigent legal aid requirement..." className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded text-white" />
            </div>

            <button type="submit" className="w-full py-3 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold rounded flex items-center justify-center space-x-2 text-sm">
              <Send className="w-4 h-4" />
              <span>Submit & Escalate to DLSA</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
