import React from 'react';
import { Banner } from '@urimai-kaavalan/ui';
import { Link } from 'react-router-dom';
import { FileText, Download, ShieldCheck } from 'lucide-react';

export const FamilyDocuments: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
      <Banner message="DEMONSTRATION ENVIRONMENT — SYNTHETIC DATA — NOT A REAL CASE" type="demo" />

      <div className="bg-slate-900 border-b border-slate-800 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Family Case Documents Vault</h1>
            <p className="text-xs text-slate-400 font-tamil">வழக்கு ஆவணங்களின் காப்பகம்</p>
          </div>
          <Link to="/family/dashboard" className="text-xs text-amber-400 font-semibold">← Return to Dashboard</Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-4">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
          <h2 className="text-lg font-bold text-white flex items-center space-x-2">
            <FileText className="w-5 h-5 text-amber-400" />
            <span>Authorized Case Files (Ref: Crl.OP/2026/1029)</span>
          </h2>

          <div className="space-y-3">
            <div className="p-4 bg-slate-950 border border-slate-800 rounded-lg flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-white">FIR Copy (FIR No. 421/2026)</h3>
                <p className="text-xs text-slate-400">Category: FIR • B-1 North Beach PS • SHA-256 Verified</p>
              </div>
              <button className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-amber-400 border border-slate-700 text-xs font-semibold rounded flex items-center space-x-1.5">
                <Download className="w-3.5 h-3.5" />
                <span>View PDF</span>
              </button>
            </div>

            <div className="p-4 bg-slate-950 border border-slate-800 rounded-lg flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-white">Magistrate Remand Order Sheet</h3>
                <p className="text-xs text-slate-400">Category: REMAND_ORDER • 19 July 2026</p>
              </div>
              <button className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-amber-400 border border-slate-700 text-xs font-semibold rounded flex items-center space-x-1.5">
                <Download className="w-3.5 h-3.5" />
                <span>View PDF</span>
              </button>
            </div>

            <div className="p-4 bg-slate-950 border border-slate-800 rounded-lg flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-white">DLSA Bail Petition Draft</h3>
                <p className="text-xs text-slate-400">Category: BAIL_APPLICATION • Filed by Adv. R. Ramanathan</p>
              </div>
              <button className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-amber-400 border border-slate-700 text-xs font-semibold rounded flex items-center space-x-1.5">
                <Download className="w-3.5 h-3.5" />
                <span>View PDF</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
