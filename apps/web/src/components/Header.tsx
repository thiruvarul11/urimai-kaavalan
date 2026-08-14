import React, { useState } from 'react';
import { Scale, Menu, X, ShieldAlert, LogIn, Search, BookOpen, HelpCircle } from 'lucide-react';

export const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-slate-900 border-b border-slate-800 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo & Name */}
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-amber-600/20 border border-amber-500/40 rounded-lg text-amber-500">
              <Scale className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xl font-extrabold tracking-tight text-white">URIMAI KAVALAN</span>
                <span className="px-2 py-0.5 text-xs font-semibold bg-amber-500/20 text-amber-400 border border-amber-500/30 rounded">
                  PILOT READY
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium font-tamil">
                உரிமை காவலன் — சட்ட பாதுகாப்பு மையம்
              </p>
            </div>
          </div>

          {/* Desktop Navigation links */}
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
            <a href="#home" className="text-amber-400 hover:text-amber-300 transition-colors flex items-center space-x-1.5">
              <span>Home</span>
            </a>
            <a href="#how-it-works" className="text-slate-300 hover:text-white transition-colors flex items-center space-x-1.5">
              <HelpCircle className="w-4 h-4 text-slate-400" />
              <span>How It Works</span>
            </a>
            <a href="#know-rights" className="text-slate-300 hover:text-white transition-colors flex items-center space-x-1.5">
              <BookOpen className="w-4 h-4 text-slate-400" />
              <span>Know Your Rights</span>
            </a>
            <a href="#legal-aid" className="text-slate-300 hover:text-white transition-colors flex items-center space-x-1.5">
              <ShieldAlert className="w-4 h-4 text-slate-400" />
              <span>Legal Aid</span>
            </a>
            <a href="#search-case" className="text-slate-300 hover:text-white transition-colors flex items-center space-x-1.5">
              <Search className="w-4 h-4 text-slate-400" />
              <span>Search Case</span>
            </a>
          </nav>

          {/* Action Button */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="px-4 py-2 text-sm font-semibold bg-amber-600 hover:bg-amber-500 text-slate-950 rounded-lg transition-colors flex items-center space-x-2 shadow-sm">
              <LogIn className="w-4 h-4" />
              <span>Institutional Login</span>
            </button>
          </div>

          {/* Mobile menu trigger */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-slate-400 hover:text-white focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800 px-4 pt-2 pb-6 space-y-3">
          <a
            href="#home"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block py-2 text-amber-400 font-medium"
          >
            Home
          </a>
          <a
            href="#how-it-works"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block py-2 text-slate-300 hover:text-white font-medium"
          >
            How It Works
          </a>
          <a
            href="#know-rights"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block py-2 text-slate-300 hover:text-white font-medium"
          >
            Know Your Rights
          </a>
          <a
            href="#legal-aid"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block py-2 text-slate-300 hover:text-white font-medium"
          >
            Legal Aid
          </a>
          <a
            href="#search-case"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block py-2 text-slate-300 hover:text-white font-medium"
          >
            Search Case
          </a>
          <button className="w-full mt-2 py-2.5 bg-amber-600 text-slate-950 font-semibold rounded-lg flex items-center justify-center space-x-2">
            <LogIn className="w-4 h-4" />
            <span>Institutional Login</span>
          </button>
        </div>
      )}
    </header>
  );
};
