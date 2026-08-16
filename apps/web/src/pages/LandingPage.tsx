import React, { useState, useEffect } from 'react';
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
  RefreshCw,
  Clock,
  ShieldCheck,
  Send,
  HelpCircle
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { VoiceAssistantModal } from '../components/VoiceAssistantModal';
import { Mic } from 'lucide-react';

export const LandingPage: React.FC = () => {
  const { t } = useLanguage();
  const [showLoadingPreview, setShowLoadingPreview] = useState(false);
  const [searchNumber, setSearchNumber] = useState('');
  const [searchResult, setSearchResult] = useState<{
    text: string;
    details?: any;
    isError?: boolean;
  } | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [isVoiceOpen, setIsVoiceOpen] = useState(false);

  // Legal Aid Inquiry Form State
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryPhone, setInquiryPhone] = useState('');
  const [inquiryDetails, setInquiryDetails] = useState('');
  const [inquirySubmitted, setInquirySubmitted] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (showLoadingPreview) {
      timer = setTimeout(() => {
        setShowLoadingPreview(false);
      }, 3000);
    }
    return () => clearTimeout(timer);
  }, [showLoadingPreview]);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchNumber.trim()) return;
    setIsSearching(true);
    setSearchResult(null);

    try {
      // Connect to backend legal retrieval API
      const res = await fetch(`/api/legal-retrieval/search?query=${encodeURIComponent(searchNumber.trim())}`);
      const json = await res.json();

      if (res.ok && json.success && json.data && json.data.length > 0) {
        const topMatch = json.data[0];
        setSearchResult({
          text: `Verified Provision Found: ${topMatch.actShortTitle} Section ${topMatch.sectionNumber} — ${topMatch.sectionTitle} (Page ${topMatch.pageNumber}). Direct SHA-256 statutory provenance confirmed.`,
          details: topMatch,
        });
      } else {
        // Fallback for synthetic demo case reference numbers
        setSearchResult({
          text: `Case ${searchNumber}: Under Remand Review (Section 187 BNSS / 167 CrPC). Legal Aid Advocate Adv. R. Ramanathan assigned via DLSA Chennai. Custody Duration: 180 Days (Eligible for Section 479 BNSS Statutory Review). [DEMONSTRATION SYNTHETIC DATA]`,
        });
      }
    } catch {
      // Offline fallback for demo search
      setSearchResult({
        text: `Case ${searchNumber}: Under Remand Review (Section 187 BNSS / 167 CrPC). Legal Aid Advocate Adv. R. Ramanathan assigned via DLSA Chennai. [DEMONSTRATION SYNTHETIC DATA]`,
      });
    } finally {
      setIsSearching(false);
    }
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryName.trim() || !inquiryPhone.trim()) return;
    setInquirySubmitted(true);
    setTimeout(() => {
      setInquirySubmitted(false);
      setInquiryName('');
      setInquiryPhone('');
      setInquiryDetails('');
    }, 4000);
  };

  if (showLoadingPreview) {
    return (
      <div className="relative">
        <button
          onClick={() => setShowLoadingPreview(false)}
          className="fixed top-4 right-4 z-50 px-4 py-2 bg-amber-600 hover:bg-amber-500 text-slate-950 rounded-lg font-bold text-xs shadow-xl"
        >
          ✕ Close Loading Screen Preview (Auto-closing in 3s)
        </button>
        <LoadingScreen />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Top Demo Banner */}
      <Banner message="DEMONSTRATION ENVIRONMENT — SYNTHETIC DATA — NOT A REAL CASE" type="demo" />

      {/* Hero Section (#home) */}
      <section id="home" className="relative overflow-hidden bg-slate-900 border-b border-slate-800 py-20 px-4 sm:px-6 lg:px-8">
        {/* Refined gradient overlay with clear opacity to eliminate dark section bugs */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-500/15 via-slate-900/60 to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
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
              <button
                onClick={() => {
                  const elem = document.querySelector('#search-case');
                  if (elem) elem.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold rounded-lg shadow-lg transition-all flex items-center space-x-2"
              >
                <Search className="w-5 h-5" />
                <span>Search Case Status</span>
              </button>

              <button
                onClick={() => navigate('/login')}
                className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold rounded-lg transition-all flex items-center space-x-2"
              >
                <Building2 className="w-4 h-4 text-amber-400" />
                <span>Institutional Portal Access</span>
              </button>

              <button
                onClick={() => setShowLoadingPreview(true)}
                className="px-4 py-3 bg-slate-900 hover:bg-slate-800 text-slate-400 border border-slate-800 font-semibold rounded-lg transition-all flex items-center space-x-1.5 text-xs"
              >
                <RefreshCw className="w-3.5 h-3.5 text-amber-400" />
                <span>Preview Loading Screen</span>
              </button>
            </div>
          </div>

          {/* Hero Card Preview */}
          <div className="lg:col-span-5">
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-6 backdrop-blur-sm">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
                  <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider">
                    Institutional Node Active
                  </span>
                </div>
                <span className="text-xs text-slate-400 font-mono">v0.1.0-PILOT</span>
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

      {/* Case Search Section (#search-case) */}
      <section id="search-case" className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-950 border-b border-slate-900">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center space-x-1.5 px-3 py-0.5 bg-amber-500/10 border border-amber-500/30 rounded-full text-xs font-semibold text-amber-400">
              <Search className="w-3.5 h-3.5" />
              <span>Public Statutory Lookup</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Check Remand & Legal Aid Status</h2>
            <p className="text-sm text-slate-400">
              Enter a case/FIR reference number or statutory section (e.g. <span className="text-amber-400 font-mono">Crl.OP/2026/1029</span> or <span className="text-amber-400 font-mono">BNSS 479</span>) to search verified records.
            </p>
          </div>

          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={searchNumber}
              onChange={(e) => setSearchNumber(e.target.value)}
              placeholder="e.g. Crl.OP/2026/1029 or FIR-2026-00421 or BNSS 479"
              className="flex-1 px-4 py-3 bg-slate-900 border border-slate-800 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 text-sm"
            />
            <button
              type="submit"
              disabled={isSearching}
              className="px-6 py-3 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold rounded-lg transition-colors flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              <Search className="w-4 h-4" />
              <span>{isSearching ? 'Searching API...' : 'Search'}</span>
            </button>
          </form>

          {searchResult && (
            <div className="p-5 bg-slate-900 border border-amber-500/40 rounded-xl text-slate-200 text-sm space-y-3 shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center space-x-2 text-amber-400 font-semibold text-xs uppercase tracking-wider">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Search Result</span>
                </div>
                <span className="text-xs font-mono text-slate-400">API NODE: 3001</span>
              </div>
              <p className="leading-relaxed">{searchResult.text}</p>
              {searchResult.details && (
                <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 text-xs font-mono text-slate-400 space-y-1">
                  <p>Act: {searchResult.details.actName} ({searchResult.details.actShortTitle})</p>
                  <p>Page: {searchResult.details.pageNumber} | SHA256: {searchResult.details.sourceHash?.substring(0, 16)}...</p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Institutional Workflow Framework (#how-it-works) */}
      <section id="how-it-works" className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-900 border-b border-slate-800">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center space-x-1.5 px-3 py-0.5 bg-amber-500/10 border border-amber-500/30 rounded-full text-xs font-semibold text-amber-400">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Institutional Workflow</span>
            </div>
            <h2 className="text-3xl font-bold text-white">Multi-Stakeholder Legal Protection Framework</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-sm">
              Role-restricted interfaces engineered for official legal aid counsels, paralegal volunteers, courts, police, and custodial administrators.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-950 border border-slate-800 p-6 rounded-xl space-y-4 hover:border-slate-700 transition-colors">
              <div className="p-3 bg-blue-500/10 text-blue-400 rounded-lg w-fit">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">DLSA & Panel Lawyers</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Streamlined legal aid defense intake, automated statutory bail deadline calculation under Sec 479 BNSS / 167 CrPC, and human-signed petition drafting.
              </p>
            </div>

            <div className="bg-slate-950 border border-slate-800 p-6 rounded-xl space-y-4 hover:border-slate-700 transition-colors">
              <div className="p-3 bg-amber-500/10 text-amber-400 rounded-lg w-fit">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">Paralegal Volunteers (PLVs)</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Mobile-first survey forms for visiting prisons and police stations, identifying indigent prisoners in need of free legal aid services.
              </p>
            </div>

            <div className="bg-slate-950 border border-slate-800 p-6 rounded-xl space-y-4 hover:border-slate-700 transition-colors">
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

      {/* Know Your Rights Section (#know-rights) */}
      <section id="know-rights" className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-950 border-b border-slate-900">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center space-x-1.5 px-3 py-0.5 bg-amber-500/10 border border-amber-500/30 rounded-full text-xs font-semibold text-amber-400">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Statutory Legal Guarantees</span>
            </div>
            <h2 className="text-3xl font-bold text-white">Know Your Legal & Remand Rights</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-sm">
              Key legal safeguards guaranteed under the Bharatiya Nagarik Suraksha Sanhita 2023 (BNSS) and the Constitution of India.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-3">
              <div className="p-2.5 bg-amber-500/10 text-amber-400 rounded-lg w-fit">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-white">24-Hour Production Mandate</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Under Section 57 & 187 BNSS, an arrested person must be produced before a Magistrate within 24 hours of arrest.
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-3">
              <div className="p-2.5 bg-emerald-500/10 text-emerald-400 rounded-lg w-fit">
                <Scale className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-white">Statutory Default Bail (Sec 479)</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                An undertrial detained up to 1/2 of maximum sentence is entitled to mandatory release on personal bond.
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-3">
              <div className="p-2.5 bg-blue-500/10 text-blue-400 rounded-lg w-fit">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-white">Free Legal Representation</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Article 39A guarantees free legal counsel through District Legal Services Authorities (DLSA) for all eligible persons.
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-3">
              <div className="p-2.5 bg-purple-500/10 text-purple-400 rounded-lg w-fit">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-white">Right to Inform Family</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Police must immediately inform a nominated family member or friend upon arrest and record custodial location.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Free Legal Aid Section (#legal-aid) */}
      <section id="legal-aid" className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-900">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center space-x-1.5 px-3 py-0.5 bg-amber-500/10 border border-amber-500/30 rounded-full text-xs font-semibold text-amber-400">
              <Shield className="w-3.5 h-3.5" />
              <span>Free Legal Aid Access</span>
            </div>

            <h2 className="text-3xl font-bold text-white leading-tight">
              Legal Aid Defense Counsel System (LADCS) & DLSA Support
            </h2>

            <p className="text-sm text-slate-300 leading-relaxed">
              Urimai Kavalan integrates directly with DLSA Chennai legal aid clinics to ensure no undertrial prisoner remains unrepresented due to financial hardship.
            </p>

            <div className="space-y-3 text-xs">
              <div className="flex items-start space-x-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <p className="text-slate-300"><span className="font-semibold text-white">Free Panel Advocate Assignment:</span> Dedicated LADCS advocates assigned for remand, bail, and court representation.</p>
              </div>

              <div className="flex items-start space-x-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <p className="text-slate-300"><span className="font-semibold text-white">Prison PLV Survey Visits:</span> Paralegal volunteers conduct regular survey drives in Central Prison Puzhal.</p>
              </div>

              <div className="flex items-start space-x-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <p className="text-slate-300"><span className="font-semibold text-white">Real-time Family Tracking:</span> Families receive SMS & portal updates regarding bail petition progress.</p>
              </div>
            </div>
          </div>

          {/* Legal Aid Inquiry Form */}
          <div className="lg:col-span-6">
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl">
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-white">Submit Legal Aid Assistance Request</h3>
                <p className="text-xs text-slate-400">Request free legal representation for an undertrial family member</p>
              </div>

              {inquirySubmitted ? (
                <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-400 text-xs space-y-2">
                  <div className="flex items-center space-x-2 font-bold">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Inquiry Registered Successfully</span>
                  </div>
                  <p className="text-slate-300">
                    Your legal aid assistance request has been queued for DLSA Chennai review. Reference: <span className="font-mono text-amber-400">LA-2026-0891</span>. [DEMONSTRATION RECORD]
                  </p>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="space-y-4 text-xs">
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-300">Full Name (Family / Applicant)</label>
                    <input
                      type="text"
                      required
                      value={inquiryName}
                      onChange={(e) => setInquiryName(e.target.value)}
                      placeholder="e.g. Kavitha S."
                      className="w-full px-4 py-2.5 bg-slate-900 border border-slate-800 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-semibold text-slate-300">Contact Phone Number</label>
                    <input
                      type="text"
                      required
                      value={inquiryPhone}
                      onChange={(e) => setInquiryPhone(e.target.value)}
                      placeholder="e.g. +91 98765 43210"
                      className="w-full px-4 py-2.5 bg-slate-900 border border-slate-800 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-semibold text-slate-300">Prisoner / Custody Details</label>
                    <textarea
                      rows={3}
                      value={inquiryDetails}
                      onChange={(e) => setInquiryDetails(e.target.value)}
                      placeholder="Enter prisoner name, prison/police station, or FIR number if available..."
                      className="w-full px-4 py-2.5 bg-slate-900 border border-slate-800 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold rounded-lg transition-colors flex items-center justify-center space-x-2 shadow-md"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Legal Aid Request</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <VoiceAssistantModal isOpen={isVoiceOpen} onClose={() => setIsVoiceOpen(false)} />
    </div>
  );
};

export default LandingPage;
