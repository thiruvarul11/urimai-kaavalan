import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Scale, ShieldCheck, FileText, Lock } from 'lucide-react';

export const Footer: React.FC = () => {
  const navigate = useNavigate();

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-4 md:col-span-2">
          <Link to="/" className="flex items-center space-x-3 text-white">
            <Scale className="w-6 h-6 text-amber-500" />
            <span className="text-lg font-bold">URIMAI KAVALAN (உரிமை காவலன்)</span>
          </Link>
          <p className="text-sm text-slate-400 leading-relaxed max-w-md">
            Protecting legal rights through responsible, explainable, and human-supervised legal technology designed for state legal aid defense systems, courts, police, and undertrial review committees.
          </p>
          <div className="flex items-center space-x-4 text-xs text-slate-500 pt-2">
            <span className="flex items-center space-x-1">
              <ShieldCheck className="w-4 h-4 text-amber-500" />
              <span>Human-Supervised</span>
            </span>
            <span className="flex items-center space-x-1">
              <Lock className="w-4 h-4 text-amber-500" />
              <span>Institutional Grade</span>
            </span>
            <span className="flex items-center space-x-1">
              <FileText className="w-4 h-4 text-amber-500" />
              <span>BNSS / CrPC Compliant</span>
            </span>
          </div>
        </div>

        <div>
          <h4 className="text-white text-sm font-semibold mb-4">Core Principles</h4>
          <ul className="space-y-2 text-xs">
            <li>AI Assisting, Never Replacing Justice</li>
            <li>No Verdict Predictions or Bail Guarantees</li>
            <li>Zero Synthetic Precedent Fabrication</li>
            <li>Mandatory Human Advocate Verification</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white text-sm font-semibold mb-4">Institutional Portals</h4>
          <ul className="space-y-2 text-xs">
            <li onClick={() => navigate('/login')} className="hover:text-amber-400 cursor-pointer transition-colors">
              DLSA / Legal Aid Counsel
            </li>
            <li onClick={() => navigate('/login')} className="hover:text-amber-400 cursor-pointer transition-colors">
              Paralegal Volunteers (PLV)
            </li>
            <li onClick={() => navigate('/login')} className="hover:text-amber-400 cursor-pointer transition-colors">
              Police Remand Compliance
            </li>
            <li onClick={() => navigate('/login')} className="hover:text-amber-400 cursor-pointer transition-colors">
              Prison Undertrial Review
            </li>
            <li onClick={() => navigate('/login')} className="hover:text-amber-400 cursor-pointer transition-colors">
              Judicial Research Workspace
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-slate-900 mt-8 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
        <p>© 2026 Urimai Kavalan (உரிமை காவலன்). All rights reserved.</p>
        <p className="mt-2 sm:mt-0 font-mono text-slate-600 font-medium">Pilot Production Foundation</p>
      </div>
    </footer>
  );
};

export default Footer;
