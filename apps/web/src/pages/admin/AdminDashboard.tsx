import React, { useState, useEffect } from 'react';
import { Banner } from '@urimai-kaavalan/ui';
import { ShieldAlert, Users, BookOpen, Cpu, Activity, Database, Key, Server, Lock } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const AdminDashboard: React.FC = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'GOVERNANCE' | 'RULES' | 'AUDIT' | 'INTEGRATIONS'>('GOVERNANCE');

  const integrations = [
    { name: 'e-Courts API Integration', status: 'MOCK', badge: 'OFFICIAL_AUTHORIZATION_REQUIRED' },
    { name: 'ICJS (Inter-operable Criminal Justice System)', status: 'MOCK', badge: 'OFFICIAL_AUTHORIZATION_REQUIRED' },
    { name: 'e-Prisons System', status: 'MOCK', badge: 'OFFICIAL_AUTHORIZATION_REQUIRED' },
    { name: 'NALSA / SLSA Legal Aid Portal', status: 'MOCK', badge: 'OFFICIAL_AUTHORIZATION_REQUIRED' },
    { name: 'Bhashini AI Translation Gateway', status: 'CONFIGURED', badge: 'DEMO_FALLBACK_ACTIVE' },
    { name: 'Local Statutory Legal Corpus (BNSS/BNS/BSA)', status: 'VERIFIED', badge: '1,060_PROVISIONS_LOADED' },
  ];

  const auditLogs = [
    { id: '1', action: 'EVALUATE_BAIL_ELIGIBILITY', entity: 'Case #Crl.OP/2026/1029', user: 'advocate@demo.urimaikavalan.org', time: '10 mins ago' },
    { id: '2', action: 'HUMAN_REVIEW_BAIL_ASSESSMENT', entity: 'Assessment #eval-982', user: 'dlsa@demo.urimaikavalan.org', time: '25 mins ago' },
    { id: '3', action: 'CONFIRM_DOCUMENT_OCR_FIELDS', entity: 'Document #FIR-00421', user: 'plv@demo.urimaikavalan.org', time: '1 hour ago' },
    { id: '4', action: 'DLSA_MATCH_AND_ASSIGN', entity: 'Advocate Assigned to Murugan S.', user: 'dlsa@demo.urimaikavalan.org', time: '2 hours ago' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
      <Banner message="SYSTEM ADMINISTRATION & AI GOVERNANCE WORKSPACE" type="demo" />

      {/* Header */}
      <div className="bg-slate-900 border-b border-slate-800 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 px-2.5 py-0.5 bg-red-500/10 border border-red-500/30 rounded text-xs font-semibold text-red-400 mb-2">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>ADMINISTRATIVE SYSTEM GOVERNANCE</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">System Administration & AI Oversight</h1>
            <p className="text-xs text-slate-400">Legal knowledge versioning, AI model registries, audit logs, and integration boundaries</p>
          </div>

          <div className="flex items-center space-x-3 text-xs">
            <span className="px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-emerald-400 font-mono font-bold flex items-center space-x-1.5">
              <Activity className="w-3.5 h-3.5" />
              <span>SYSTEM HEALTH: 100% OPERATIONAL</span>
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-8">
        {/* KPI Row */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">User Accounts</span>
            <p className="text-2xl font-bold text-white">11 Roles Configured</p>
            <span className="text-xs text-emerald-400 font-medium">RBAC Active</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Legal Corpus Provisions</span>
            <p className="text-2xl font-bold text-amber-400">1,060 Provisions</p>
            <span className="text-xs text-slate-400">BNSS 2023 / BNS 2023 / BSA 2023</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Legal Rule Engine Version</span>
            <p className="text-2xl font-bold text-white">v1.4 (BNSS Sec 479)</p>
            <span className="text-xs text-emerald-400 font-medium">Deterministic Logic</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">AI Model Mode</span>
            <p className="text-2xl font-bold text-amber-400">DEMO MODE</p>
            <span className="text-xs text-slate-400">Explainable Rules Enabled</span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-800 space-x-4 text-xs font-bold">
          <button
            onClick={() => setActiveTab('GOVERNANCE')}
            className={`pb-3 transition-colors ${
              activeTab === 'GOVERNANCE' ? 'text-amber-400 border-b-2 border-amber-400' : 'text-slate-400 hover:text-white'
            }`}
          >
            System Governance
          </button>
          <button
            onClick={() => setActiveTab('RULES')}
            className={`pb-3 transition-colors ${
              activeTab === 'RULES' ? 'text-amber-400 border-b-2 border-amber-400' : 'text-slate-400 hover:text-white'
            }`}
          >
            Legal Rule Versions
          </button>
          <button
            onClick={() => setActiveTab('INTEGRATIONS')}
            className={`pb-3 transition-colors ${
              activeTab === 'INTEGRATIONS' ? 'text-amber-400 border-b-2 border-amber-400' : 'text-slate-400 hover:text-white'
            }`}
          >
            Government Integrations Status
          </button>
          <button
            onClick={() => setActiveTab('AUDIT')}
            className={`pb-3 transition-colors ${
              activeTab === 'AUDIT' ? 'text-amber-400 border-b-2 border-amber-400' : 'text-slate-400 hover:text-white'
            }`}
          >
            System Audit Logs
          </button>
        </div>

        {/* Tab 1: System Governance */}
        {activeTab === 'GOVERNANCE' && (
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-6">
            <h3 className="text-base font-bold text-white flex items-center space-x-2">
              <Users className="w-5 h-5 text-amber-400" />
              <span>Role-Based Access Control (RBAC) & Institutional Accounts</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                <span className="font-bold text-amber-400">FAMILY PORTAL</span>
                <p className="text-slate-400">Undertrial families access case timeline, bail screening, documents, and voice help.</p>
                <span className="text-[10px] text-emerald-400 font-mono">DEMO: family@demo.urimaikavalan.org</span>
              </div>

              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                <span className="font-bold text-amber-400">DLSA PORTAL</span>
                <p className="text-slate-400">District Legal Services Authority queue triage, advocate matching, and UTMC reports.</p>
                <span className="text-[10px] text-emerald-400 font-mono">DEMO: dlsa@demo.urimaikavalan.org</span>
              </div>

              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                <span className="font-bold text-amber-400">ADVOCATE PORTAL</span>
                <p className="text-slate-400">Panel advocates review AI briefs, file bail petitions, and record human legal signoffs.</p>
                <span className="text-[10px] text-emerald-400 font-mono">DEMO: advocate@demo.urimaikavalan.org</span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Legal Rule Versions */}
        {activeTab === 'RULES' && (
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center space-x-2">
              <BookOpen className="w-5 h-5 text-amber-400" />
              <span>Versioned Statutory Legal Rules</span>
            </h3>

            <div className="space-y-3 text-xs">
              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="font-bold text-white">RULE-BNSS-479-v1.4</span>
                  <p className="text-slate-400">Mandatory Statutory Bail after 1/3rd sentence for first-time undertrial prisoners.</p>
                </div>
                <span className="px-2.5 py-1 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded font-bold">
                  ACTIVE & VERIFIED
                </span>
              </div>

              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="font-bold text-white">RULE-BNSS-187-v1.2</span>
                  <p className="text-slate-400">Default Bail entitlement upon failure to file police chargesheet within 60/90 days.</p>
                </div>
                <span className="px-2.5 py-1 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded font-bold">
                  ACTIVE & VERIFIED
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Government Integrations Status */}
        {activeTab === 'INTEGRATIONS' && (
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center space-x-2">
              <Server className="w-5 h-5 text-amber-400" />
              <span>Official Government Integration Boundaries</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              {integrations.map((item, idx) => (
                <div key={idx} className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white">{item.name}</span>
                    <span
                      className={`px-2 py-0.5 text-[10px] font-bold rounded ${
                        item.status === 'VERIFIED'
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                          : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <span className="inline-block text-[10px] font-mono text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
                    REQUIREMENT: {item.badge}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Audit Logs */}
        {activeTab === 'AUDIT' && (
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center space-x-2">
              <Lock className="w-5 h-5 text-amber-400" />
              <span>Immutable System Audit Trail</span>
            </h3>

            <div className="divide-y divide-slate-800 text-xs">
              {auditLogs.map((log) => (
                <div key={log.id} className="py-3 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-amber-400 font-mono">{log.action}</span>
                    <p className="text-slate-300">{log.entity} • User: {log.user}</p>
                  </div>
                  <span className="text-[10px] text-slate-500">{log.time}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
