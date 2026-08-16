import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Scale, LogIn, Key, Mail, Shield, Sparkles, AlertCircle } from 'lucide-react';
import { UserRole } from '@urimai-kaavalan/types';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000); // 10s safe timeout

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      const contentType = res.headers.get('content-type');
      let json;
      if (contentType && contentType.includes('application/json')) {
        json = await res.json();
      } else {
        const rawText = await res.text();
        throw new Error(rawText || `Server error (HTTP ${res.status}).`);
      }

      if (!res.ok || !json.success) {
        throw new Error(json.error?.message || 'Invalid email or password.');
      }

      login(json.data.token, json.data.user);
      redirectUserByRole(json.data.user.role);
    } catch (err: unknown) {
      if (err instanceof Error && err.name === 'AbortError') {
        setError('Authentication request timed out after 10s. Please ensure API server is running on port 3001.');
      } else {
        const msg = err instanceof Error ? err.message : 'Login failed.';
        setError(msg);
      }
    } finally {
      clearTimeout(timeoutId);
      setLoading(false);
    }
  };

  const redirectUserByRole = (role: UserRole) => {
    switch (role) {
      case 'FAMILY':
        navigate('/family/dashboard');
        break;
      case 'ADVOCATE':
        navigate('/advocate/dashboard');
        break;
      case 'PLV':
        navigate('/plv/dashboard');
        break;
      case 'DLSA':
        navigate('/dlsa/dashboard');
        break;
      case 'POLICE':
        navigate('/police/dashboard');
        break;
      case 'PRISON':
        navigate('/prison/dashboard');
        break;
      case 'COURT':
        navigate('/court/dashboard');
        break;
      case 'JUDICIAL_RESEARCH':
        navigate('/research/dashboard');
        break;
      case 'NGO':
        navigate('/ngo/dashboard');
        break;
      case 'LEGAL_REVIEWER':
        navigate('/reviewer/dashboard');
        break;
      case 'ADMIN':
        navigate('/admin/dashboard');
        break;
      default:
        navigate('/family/dashboard');
        break;
    }
  };

  const handleDemoLogin = (demoEmail: string) => {
    setEmail(demoEmail);
    setPassword('Password123!');
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        {/* Left Side Info */}
        <div className="md:col-span-5 space-y-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-amber-500/20 text-amber-400 rounded-xl border border-amber-500/30">
              <Scale className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white tracking-tight">URIMAI KAVALAN</h1>
              <p className="text-xs text-amber-400 font-tamil">உரிமை காவலன்</p>
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-white">Institutional Legal Portal Access</h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              Secure, role-authenticated access for families, legal aid defense counsels, paralegal volunteers, DLSAs, courts, police, and prisons.
            </p>
          </div>

          <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-3">
            <div className="flex items-center space-x-2 text-amber-400 font-semibold text-xs uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              <span>Demo Quick-Login Presets</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                type="button"
                onClick={() => handleDemoLogin('family@demo.urimaikavalan.org')}
                className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded border border-slate-700 text-left font-medium"
              >
                Family User
              </button>
              <button
                type="button"
                onClick={() => handleDemoLogin('advocate@demo.urimaikavalan.org')}
                className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded border border-slate-700 text-left font-medium"
              >
                Advocate (LADCS)
              </button>
              <button
                type="button"
                onClick={() => handleDemoLogin('plv@demo.urimaikavalan.org')}
                className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded border border-slate-700 text-left font-medium"
              >
                PLV Volunteer
              </button>
              <button
                type="button"
                onClick={() => handleDemoLogin('dlsa@demo.urimaikavalan.org')}
                className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded border border-slate-700 text-left font-medium"
              >
                DLSA Officer
              </button>
              <button
                type="button"
                onClick={() => handleDemoLogin('police@demo.urimaikavalan.org')}
                className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded border border-slate-700 text-left font-medium"
              >
                Police Officer
              </button>
              <button
                type="button"
                onClick={() => handleDemoLogin('prison@demo.urimaikavalan.org')}
                className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded border border-slate-700 text-left font-medium"
              >
                Prison Officer
              </button>
              <button
                type="button"
                onClick={() => handleDemoLogin('reviewer@demo.urimaikavalan.org')}
                className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded border border-slate-700 text-left font-medium"
              >
                Legal Reviewer
              </button>
              <button
                type="button"
                onClick={() => handleDemoLogin('admin@demo.urimaikavalan.org')}
                className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded border border-slate-700 text-left font-medium"
              >
                System Admin
              </button>
            </div>
          </div>
        </div>

        {/* Right Side Form */}
        <div className="md:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="space-y-1">
            <h3 className="text-xl font-bold text-white">Sign In</h3>
            <p className="text-xs text-slate-400">Enter your credentials to access your portal</p>
          </div>

          {error && (
            <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-xs font-medium flex items-start space-x-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 flex items-center space-x-1.5">
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                <span>Email Address</span>
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. advocate@demo.urimaikavalan.org"
                className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 flex items-center space-x-1.5">
                <Key className="w-3.5 h-3.5 text-slate-400" />
                <span>Password</span>
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold rounded-lg transition-colors flex items-center justify-center space-x-2 text-sm shadow-md disabled:opacity-50"
            >
              <LogIn className="w-4 h-4" />
              <span>{loading ? 'Authenticating...' : 'Sign In to Portal'}</span>
            </button>
          </form>

          <div className="flex items-center justify-center space-x-2 text-xs text-slate-500 pt-2 border-t border-slate-800">
            <Shield className="w-3.5 h-3.5 text-amber-500" />
            <span>256-Bit Encrypted Institutional Authorization</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
