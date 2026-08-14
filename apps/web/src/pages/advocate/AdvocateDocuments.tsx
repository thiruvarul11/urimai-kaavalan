import React from 'react';
import { Banner } from '@urimai-kaavalan/ui';
import { Link } from 'react-router-dom';
import { FileText, Download } from 'lucide-react';

export const AdvocateDocuments: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
      <Banner message="DEMONSTRATION ENVIRONMENT — SYNTHETIC DATA — NOT A REAL CASE" type="demo" />

      <div className="bg-slate-900 border-b border-slate-800 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Case Document Vault</h1>
            <p className="text-xs text-slate-400">Legal Aid Defense Counsel Document Manager</p>
          </div>
          <Link to="/advocate/dashboard" className="text-xs text-amber-400 font-semibold">← Return to Dashboard</Link>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-4">
        <div className="p-5 bg-slate-900 border border-slate-800 rounded-xl space-y-4">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider">FIR & Remand Orders</h2>
          <div className="space-y-2 text-xs">
            <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg flex items-center justify-between">
              <div>
                <span className="font-bold text-white block">FIR Copy (FIR No. 421/2026)</span>
                <span className="text-slate-500">Ref: Crl.OP/2026/1029 • SHA-256 Verified</span>
              </div>
              <button className="px-3 py-1 bg-slate-800 text-amber-400 border border-slate-700 rounded font-semibold">
                Download
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
