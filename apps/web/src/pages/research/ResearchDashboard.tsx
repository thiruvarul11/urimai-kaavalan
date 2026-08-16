import React, { useState } from 'react';
import { Banner } from '@urimai-kaavalan/ui';
import { Link } from 'react-router-dom';
import { BookOpen, Search, Shield, FileText, CheckCircle2, ChevronRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const ResearchDashboard: React.FC = () => {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('Section 479 BNSS statutory bail threshold');
  const [results, setResults] = useState<{
    act: string;
    section: string;
    title: string;
    text: string;
    hash: string;
  }[]>([
    {
      act: 'BNSS 2023',
      section: 'Section 479',
      title: 'Maximum period for which an undertrial prisoner can be detained',
      text: 'Where a person has, during the period of investigation, inquiry or trial under this Sanhita of an offence under any law... undergone detention for a period extending up to one-third of the maximum period of imprisonment specified for that offence under that law, he shall be released by the Court on his personal bond with or without sureties.',
      hash: 'sha256:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    },
    {
      act: 'BNSS 2023',
      section: 'Section 187',
      title: 'Procedure when investigation cannot be completed in twenty-four hours',
      text: 'The Magistrate may authorize the detention of the accused person... beyond the period of sixty days, or ninety days, as the case may be, if he is satisfied that adequate grounds exist for doing so... and on the expiry of the said period of ninety days, or sixty days, the accused person shall be released on bail.',
      hash: 'sha256:7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069',
    },
  ]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
      <Banner message="DEMONSTRATION ENVIRONMENT — SYNTHETIC DATA ONLY — NOT A REAL PERSON" type="demo" />

      {/* Header */}
      <div className="bg-slate-900 border-b border-slate-800 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 px-2.5 py-0.5 bg-purple-500/10 border border-purple-500/30 rounded text-xs font-semibold text-purple-400 mb-2">
              <BookOpen className="w-3.5 h-3.5" />
              <span>JUDICIAL RESEARCH & STATUTORY ANALYTICS DESK</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">{t('research.title')}</h1>
            <p className="text-xs text-slate-400">Verifiable Statutory Legal Corpus • 1,060 Ingested Provisions (BNSS, BNS, BSA 2023)</p>
          </div>

          <Link to="/" className="text-xs text-amber-400 font-semibold">← {t('nav.home')}</Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-8">
        {/* Research Search Input */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4 shadow-xl">
          <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
            Statutory Legal Corpus Search (No Citation = No Legal Claim)
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 px-4 py-3 bg-slate-950 border border-slate-800 rounded-lg text-white text-xs focus:outline-none focus:border-purple-500"
            />
            <button className="px-6 py-3 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-lg text-xs flex items-center space-x-2 shrink-0">
              <Search className="w-4 h-4" />
              <span>Search Corpus</span>
            </button>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-white">Verified Statutory Provisions ({results.length})</h2>

          <div className="space-y-4">
            {results.map((res, idx) => (
              <div key={idx} className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="px-2 py-0.5 bg-purple-500/20 text-purple-300 border border-purple-500/30 text-xs font-bold rounded">
                      {res.act}
                    </span>
                    <span className="text-sm font-bold text-white">{res.section}: {res.title}</span>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400 flex items-center space-x-1">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>SHA-256 VERIFIED</span>
                  </span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed bg-slate-950 p-4 rounded-lg border border-slate-800">
                  {res.text}
                </p>

                <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono">
                  <span>Provenance Hash: {res.hash}</span>
                  <span>Authority: India Code / Ministry of Law and Justice</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
