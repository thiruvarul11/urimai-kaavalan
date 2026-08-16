import React, { useState } from 'react';
import { Banner } from '@urimai-kaavalan/ui';
import { Link } from 'react-router-dom';
import { Scale, Users, UserPlus, AlertCircle, FileCheck, ChevronRight, Filter, Download, Sparkles, CheckCircle2 } from 'lucide-react';
import { UTMCReportExportModal } from '../../components/UTMCReportExportModal';
import { PriorityLevel, UTMCReportItem } from '@urimai-kaavalan/types';
import { useLanguage } from '../../context/LanguageContext';

export const DLSADashboard: React.FC = () => {
  const { t } = useLanguage();
  const [selectedPriority, setSelectedPriority] = useState<PriorityLevel | 'ALL'>('ALL');
  const [isUTMCOpen, setIsUTMCOpen] = useState(false);
  const [matchedLawyer, setMatchedLawyer] = useState<string | null>(null);

  const sampleCases = [
    {
      id: 'demo-case-1',
      caseNumber: 'Crl.OP/2026/1029',
      firNumber: 'FIR-2026-00421',
      prisonerName: 'Murugan S.',
      courtName: 'XVIII Metropolitan Magistrate Court',
      policeStation: 'B-1 North Beach PS',
      priorityLevel: 'CRITICAL' as PriorityLevel,
      triageScore: 92,
      urgencyReasons: ['Section 479 BNSS Statutory Threshold Met', 'No Assigned Advocate'],
      custodyDaysServed: 45,
      assignedAdvocate: 'Adv. R. Ramanathan',
      assignedPLV: 'Meenakshi Sundaram',
      latestBailStatus: 'ELIGIBLE',
    },
    {
      id: 'demo-case-2',
      caseNumber: 'Crl.OP/2026/0892',
      firNumber: 'FIR-2026-00388',
      prisonerName: 'Anand K.',
      courtName: 'Sessions Court Hall 4',
      policeStation: 'G-3 Kilpauk PS',
      priorityLevel: 'HIGH' as PriorityLevel,
      triageScore: 78,
      urgencyReasons: ['Chargesheet Deadline (60 days) Approaching'],
      custodyDaysServed: 52,
      assignedAdvocate: null,
      assignedPLV: 'Meenakshi Sundaram',
      latestBailStatus: 'POTENTIALLY_ELIGIBLE',
    },
  ];

  const utmcItems: UTMCReportItem[] = sampleCases.map((c) => ({
    caseNumber: c.caseNumber,
    prisonerName: c.prisonerName,
    custodyNumber: `CUST-${c.id}`,
    district: 'Chennai',
    offenseSections: 'Section 303 BNS',
    custodyDays: c.custodyDaysServed,
    bailStatus: c.latestBailStatus,
    priority: c.priorityLevel,
    recommendation: 'Statutory Bail Referral',
  }));

  const filteredCases = selectedPriority === 'ALL' ? sampleCases : sampleCases.filter((c) => c.priorityLevel === selectedPriority);

  const handleAutoMatch = (caseId: string) => {
    setMatchedLawyer('Adv. S. Sundararajan (Score: 95/100 — Chennai District Specialist)');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
      <Banner message="DEMONSTRATION ENVIRONMENT — SYNTHETIC DATA — NOT A REAL CASE" type="demo" />

      {/* Header */}
      <div className="bg-slate-900 border-b border-slate-800 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 px-2.5 py-0.5 bg-amber-500/10 border border-amber-500/30 rounded text-xs font-semibold text-amber-400 mb-2">
              <Scale className="w-3.5 h-3.5" />
              <span>DISTRICT LEGAL SERVICES AUTHORITY (DLSA) GOVERNANCE</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">DLSA Officer Control Desk</h1>
            <p className="text-xs text-slate-400">District Legal Services Authority — Chennai District Headquarters</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setIsUTMCOpen(true)}
              className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-amber-400 border border-slate-700 rounded-xl text-xs font-bold flex items-center space-x-2 shadow-sm"
            >
              <Download className="w-4 h-4" />
              <span>Export UTMC Report</span>
            </button>

            <Link
              to="/dlsa/queue"
              className="px-4 py-2.5 bg-amber-600 hover:bg-amber-500 text-slate-950 rounded-xl text-xs font-bold flex items-center space-x-2 shadow-sm"
            >
              <UserPlus className="w-4 h-4" />
              <span>Assign Advocate / PLV Queue</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-8">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Active Legal Aid Queue</span>
            <p className="text-2xl font-extrabold text-white">12 Cases</p>
            <span className="text-xs text-amber-400">Under Legal Aid Management</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Critical Priority Cases</span>
            <p className="text-2xl font-extrabold text-red-400">3 Cases</p>
            <span className="text-xs text-slate-400">Requires Immediate Signoff</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Panel Lawyers Active</span>
            <p className="text-2xl font-extrabold text-white">18 Lawyers</p>
            <span className="text-xs text-emerald-400">LADCS Roster</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">PLV Field Desk Active</span>
            <p className="text-2xl font-extrabold text-white">8 PLVs</p>
            <span className="text-xs text-slate-400">Prison & Station Coverage</span>
          </div>
        </div>

        {matchedLawyer && (
          <div className="p-4 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-xl text-xs flex items-center justify-between font-bold">
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
              <span>AI Advocate Match Successful: {matchedLawyer}</span>
            </div>
            <button onClick={() => setMatchedLawyer(null)} className="text-slate-300 hover:text-white">
              Dismiss
            </button>
          </div>
        )}

        {/* Priority Filter & Queue */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="text-xl font-bold text-white">DLSA Priority Case Triage Queue</h2>

            {/* Filter Buttons */}
            <div className="flex items-center space-x-2 text-xs font-bold">
              <Filter className="w-4 h-4 text-slate-400" />
              <button
                onClick={() => setSelectedPriority('ALL')}
                className={`px-3 py-1.5 rounded-lg border ${
                  selectedPriority === 'ALL' ? 'bg-amber-500 text-slate-950 border-amber-400' : 'bg-slate-900 text-slate-300 border-slate-800'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setSelectedPriority('CRITICAL')}
                className={`px-3 py-1.5 rounded-lg border ${
                  selectedPriority === 'CRITICAL' ? 'bg-red-600 text-white border-red-500' : 'bg-slate-900 text-slate-300 border-slate-800'
                }`}
              >
                Critical
              </button>
              <button
                onClick={() => setSelectedPriority('HIGH')}
                className={`px-3 py-1.5 rounded-lg border ${
                  selectedPriority === 'HIGH' ? 'bg-amber-500 text-slate-950 border-amber-400' : 'bg-slate-900 text-slate-300 border-slate-800'
                }`}
              >
                High
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {filteredCases.map((c) => (
              <div key={c.id} className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4 shadow-xl">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span
                        className={`px-2.5 py-0.5 text-xs font-extrabold rounded ${
                          c.priorityLevel === 'CRITICAL'
                            ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                            : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                        }`}
                      >
                        {c.priorityLevel} PRIORITY (SCORE: {c.triageScore}/100)
                      </span>
                      <span className="text-xs font-mono text-amber-400">{c.caseNumber}</span>
                    </div>

                    <h3 className="text-lg font-bold text-white">{c.prisonerName} ({c.firNumber})</h3>
                    <p className="text-xs text-slate-400">
                      {c.courtName} • {c.policeStation} • Custody: {c.custodyDaysServed} days
                    </p>
                  </div>

                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => handleAutoMatch(c.id)}
                      className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-amber-400 border border-slate-700 text-xs font-bold rounded-lg flex items-center space-x-1.5"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Auto-Match Advocate</span>
                    </button>

                    <Link
                      to={`/dlsa/cases/${c.id}`}
                      className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold text-xs rounded-lg flex items-center space-x-1"
                    >
                      <span>Manage Case</span>
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                {/* Urgency Factors list */}
                <div className="space-y-1 text-xs">
                  <span className="text-[10px] uppercase font-bold text-slate-400">Detected Triage Urgency Triggers:</span>
                  <div className="flex flex-wrap gap-2">
                    {c.urgencyReasons.map((reason, idx) => (
                      <span key={idx} className="px-2 py-1 bg-slate-950 border border-slate-800 text-slate-300 rounded">
                        • {reason}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* UTMC Export Modal */}
      <UTMCReportExportModal isOpen={isUTMCOpen} onClose={() => setIsUTMCOpen(false)} items={utmcItems} district="Chennai" />
    </div>
  );
};
