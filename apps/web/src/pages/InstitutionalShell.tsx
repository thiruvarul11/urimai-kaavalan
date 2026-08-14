import React from 'react';
import { Banner } from '@urimai-kaavalan/ui';
import { Link } from 'react-router-dom';
import { Building2, Shield, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const InstitutionalShell: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
      <Banner message="DEMONSTRATION ENVIRONMENT — SYNTHETIC DATA — NOT A REAL CASE" type="demo" />

      <div className="bg-slate-900 border-b border-slate-800 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <span className="px-2.5 py-0.5 bg-amber-500/20 text-amber-400 border border-amber-500/30 text-xs font-semibold rounded">
              INSTITUTIONAL NODE: {user?.role}
            </span>
            <h1 className="text-2xl font-bold text-white mt-2">{user?.fullName} Control Desk</h1>
            <p className="text-xs text-slate-400">Authenticated Institutional Role: {user?.role}</p>
          </div>
          <Link to="/" className="text-xs text-amber-400 font-semibold">← Return Home</Link>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-6">
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-xl space-y-4 text-xs">
          <div className="flex items-center space-x-3 text-amber-400">
            <Building2 className="w-6 h-6" />
            <h2 className="text-base font-bold text-white">Institutional Supervision Node Active</h2>
          </div>
          <p className="text-slate-300 leading-relaxed">
            Welcome to the role workspace for {user?.role}. This workspace is configured with server-side authorization middleware enforcing strict role isolation.
          </p>

          <div className="p-4 bg-slate-950 border border-slate-800 rounded-lg space-y-2">
            <span className="text-amber-400 font-semibold block">Official Status Note:</span>
            <p className="text-slate-400">
              OFFICIAL INTEGRATION NOT CONFIGURED — AUTHORIZATION REQUIRED for live state databases. Synthetic demonstration mode active.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
