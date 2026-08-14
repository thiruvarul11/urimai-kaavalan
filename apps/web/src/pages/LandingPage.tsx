import React, { useState } from 'react';
import { Banner, LoadingScreen } from '@urimai-kaavalan/ui';
import {
  Shield,
  FileCheck,
  Users,
  Search,
  Scale,
  CheckCircle2,
  AlertTriangle,
  BookOpen,
  Building2,
  RefreshCw
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  const [showLoadingPreview, setShowLoadingPreview] = useState(false);
  const [searchNumber, setSearchNumber] = useState('');
  const [searchResult, setSearchResult] = useState<string | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchNumber.trim()) return;
    setSearchResult(
      `Case ${searchNumber}: Under Remand Review (Section 187 BNSS / 167 CrPC). Legal Aid Advocate assigned via DLSA Chennai. [DEMO SYNTHETIC RECORD]`
    );
  };

  if (showLoadingPreview) {
    return (
      <div className="relative">
        <button
          onClick={() => setShowLoadingPreview(false)}
          className="fixed top-4 right-4 z-50 px-4 py-2 bg-red-600 text-white rounded-lg font-semibold text-xs shadow-lg"
        >
          Close Loading Screen Preview
        </button>
        <LoadingScreen />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Top Demo Banner */}
      <Banner message="DEMONSTRATION ENVIRONMENT — SYNTHETIC DATA — NOT A REAL CASE" type="demo" />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-900 border-b border-slate-800 py-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-500/10 via-slate-900 to-slate-950 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-amber-500/10 border border-amber-500/30 rounded-full text-xs font-semibold text-amber-400">
              <Shield className="w-3.5 h-3.5" />
              <span>Responsible & Explainable Legal Tech</span>
            </div>

            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
                URIMAI KAVALAN
              </h1>
              <h2 className="text-3xl sm:text-4xl font-bold text-amber-400 font-tamil">
                உரிமை காவலன்
              </h2>
            </div>

            <p className="text-lg text-slate-300 font-medium max-w-2xl leading-relaxed">
              Protecting Legal Rights Through Responsible, Explainable and Human-Supervised Technology.
            </p>

            <p className="text-sm text-slate-400 leading-relaxed max-w-2xl">
              An institutional platform engineered to safeguard statutory undertrial rights, accelerate Legal Aid Defense Counsel (LADCS) assignments, and monitor remand compliance across police stations, prisons, and courts.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="#search-case"
                className="px-6 py-3 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold rounded-lg shadow-lg transition-all flex items-center space-x-2"
              >
                <Search className="w-5 h-5" />
                <span>Search Case Status</span>
              </a>

              <button
                onClick={() => setShowLoadingPreview(true)}
                className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold rounded-lg transition-all flex items-center space-x-2"
              >
                <RefreshCw className="w-4 h-4 text-amber-400" />
                <span>Preview Loading Screen</span>
              </button>
            </div>
          </div>

          {/* Hero Card Preview */}
          <div className="lg:col-span-5">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
                  <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider">
                    Institutional Node Active
                  </span>
                </div>
                <span className="text-xs text-slate-400 font-mono">v0.1.0-PHASE0</span>
              </div>

              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">
                  Core AI Safeguard Rules
                </h3>

                <div className="space-y-3 text-xs">
                  <div className="p-3 bg-slate-950/80 rounded-lg border border-slate-800 flex items-start space-x-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white">Determinism Over Speculation</p>
                      <p className="text-slate-400">Statutory timelines calculated via hardcoded legal rules, never language models.</p>
                    </div>
                  </div>

                  <div className="p-3 bg-slate-950/80 rounded-lg border border-slate-800 flex items-start space-x-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white">Human Advocate Oversight</p>
                      <p className="text-slate-400">All legal aid drafts require verified advocate countersign before court filing.</p>
                    </div>
                  </div>

                  <div className="p-3 bg-slate-950/80 rounded-lg border border-slate-800 flex items-start space-x-3">
                    <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white">No Verdict Predictions</p>
                      <p className="text-slate-400">Platform strictly refuses judicial decision modeling or bail release guarantees.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Search Demo Section */}
      <section id="search-case" className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-950 border-b border-slate-900">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold text-white">Check Remand & Legal Aid Status</h2>
            <p className="text-sm text-slate-400">
              Enter a case or FIR reference number to check undertrial custody duration and DLSA support status.
            </p>
          </div>

          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={searchNumber}
              onChange={(e) => setSearchNumber(e.target.value)}
              placeholder="e.g. Crl.OP/2026/1029 or FIR-2026-00421"
              className="flex-1 px-4 py-3 bg-slate-900 border border-slate-800 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold rounded-lg transition-colors flex items-center justify-center space-x-2"
            >
              <Search className="w-4 h-4" />
              <span>Search</span>
            </button>
          </form>

          {searchResult && (
            <div className="p-4 bg-slate-900 border border-amber-500/30 rounded-lg text-slate-200 text-sm space-y-2">
              <div className="flex items-center space-x-2 text-amber-400 font-semibold text-xs uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4" />
                <span>Synthetic Demo Search Result</span>
              </div>
              <p>{searchResult}</p>
            </div>
          )}
        </div>
      </section>

      {/* Institutional Stakeholders Section */}
      <section id="how-it-works" className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-900">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <h2 className="text-3xl font-bold text-white">Institutional Workflow Framework</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-sm">
              Role-restricted interfaces built specifically for official justice ecosystem stakeholders.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-950 border border-slate-800 p-6 rounded-xl space-y-4">
              <div className="p-3 bg-blue-500/10 text-blue-400 rounded-lg w-fit">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">DLSA & Panel Lawyers</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Streamlined legal aid defense intake, automated statutory bail deadline calculation under Sec 187 BNSS / 167 CrPC, and human-signed petition drafting.
              </p>
            </div>

            <div className="bg-slate-950 border border-slate-800 p-6 rounded-xl space-y-4">
              <div className="p-3 bg-amber-500/10 text-amber-400 rounded-lg w-fit">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">Paralegal Volunteers (PLVs)</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Mobile-first survey forms for visiting prisons and police stations, identifying indigent prisoners in need of free legal aid services.
              </p>
            </div>

            <div className="bg-slate-950 border border-slate-800 p-6 rounded-xl space-y-4">
              <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-lg w-fit">
                <FileCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">Undertrial Review Committee (URC)</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Automated quarterly reporting for Sec 479 BNSS / 436A CrPC long-detention prisoner releases and systemic congestion metrics.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
