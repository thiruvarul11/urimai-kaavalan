import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Scale, Menu, X, ShieldAlert, LogIn, Search, BookOpen, HelpCircle, LogOut, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { LanguageSelector } from './LanguageSelector';

export const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, logout, isAuthenticated } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleNavClick = (sectionId: string) => {
    setIsMobileMenuOpen(false);
    if (window.location.pathname !== '/') {
      navigate(`/${sectionId}`);
    } else {
      const element = document.querySelector(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const getDashboardRoute = () => {
    if (!user) return '/login';
    switch (user.role) {
      case 'FAMILY':
        return '/family/dashboard';
      case 'ADVOCATE':
        return '/advocate/dashboard';
      case 'PLV':
        return '/plv/dashboard';
      case 'DLSA':
        return '/dlsa/dashboard';
      case 'POLICE':
        return '/police/dashboard';
      case 'PRISON':
        return '/prison/dashboard';
      case 'COURT':
        return '/court/dashboard';
      case 'JUDICIAL_RESEARCH':
        return '/research/dashboard';
      case 'NGO':
        return '/ngo/dashboard';
      case 'LEGAL_REVIEWER':
        return '/reviewer/dashboard';
      case 'ADMIN':
        return '/admin/dashboard';
      default:
        return '/family/dashboard';
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-slate-900 border-b border-slate-800 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo & Name */}
          <Link to="/" className="flex items-center space-x-3 cursor-pointer group">
            <div className="p-2.5 bg-amber-600/20 border border-amber-500/40 rounded-lg text-amber-500 group-hover:border-amber-500 transition-colors">
              <Scale className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xl font-extrabold tracking-tight text-white group-hover:text-amber-400 transition-colors">
                  URIMAI KAVALAN
                </span>
                <span className="px-2 py-0.5 text-xs font-semibold bg-amber-500/20 text-amber-400 border border-amber-500/30 rounded">
                  {t('nav.pilotReady')}
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium font-tamil">
                உரிமை காவலன் — சட்ட பாதுகாப்பு மையம்
              </p>
            </div>
          </Link>

          {/* Desktop Navigation links */}
          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
            <button
              onClick={() => handleNavClick('#home')}
              className="text-amber-400 hover:text-amber-300 transition-colors flex items-center space-x-1.5"
            >
              <span>{t('nav.home')}</span>
            </button>
            <button
              onClick={() => handleNavClick('#how-it-works')}
              className="text-slate-300 hover:text-white transition-colors flex items-center space-x-1.5"
            >
              <HelpCircle className="w-4 h-4 text-slate-400" />
              <span>{t('nav.howItWorks')}</span>
            </button>
            <button
              onClick={() => handleNavClick('#know-rights')}
              className="text-slate-300 hover:text-white transition-colors flex items-center space-x-1.5"
            >
              <BookOpen className="w-4 h-4 text-slate-400" />
              <span>{t('nav.knowRights')}</span>
            </button>
            <button
              onClick={() => handleNavClick('#legal-aid')}
              className="text-slate-300 hover:text-white transition-colors flex items-center space-x-1.5"
            >
              <ShieldAlert className="w-4 h-4 text-slate-400" />
              <span>{t('nav.legalAid')}</span>
            </button>
            <button
              onClick={() => handleNavClick('#search-case')}
              className="text-slate-300 hover:text-white transition-colors flex items-center space-x-1.5"
            >
              <Search className="w-4 h-4 text-slate-400" />
              <span>{t('nav.searchCase')}</span>
            </button>
          </nav>

          {/* Action Button & Language Switcher */}
          <div className="hidden md:flex items-center space-x-4">
            <LanguageSelector />

            {isAuthenticated && user ? (
              <div className="flex items-center space-x-3">
                <Link
                  to={getDashboardRoute()}
                  className="px-3.5 py-2 text-xs font-bold bg-amber-500/20 text-amber-400 border border-amber-500/40 rounded-lg hover:bg-amber-500/30 transition-colors flex items-center space-x-1.5"
                >
                  <User className="w-3.5 h-3.5" />
                  <span>{user.fullName} ({user.role})</span>
                </Link>
                <button
                  onClick={logout}
                  className="p-2 text-slate-400 hover:text-red-400 transition-colors rounded-lg hover:bg-slate-800"
                  title={t('nav.logout')}
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => navigate('/login')}
                className="px-4 py-2 text-sm font-semibold bg-amber-600 hover:bg-amber-500 text-slate-950 rounded-lg transition-colors flex items-center space-x-2 shadow-sm"
              >
                <LogIn className="w-4 h-4" />
                <span>{t('nav.login')}</span>
              </button>
            )}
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
          <button
            onClick={() => handleNavClick('#home')}
            className="block w-full text-left py-2 text-amber-400 font-medium"
          >
            Home
          </button>
          <button
            onClick={() => handleNavClick('#how-it-works')}
            className="block w-full text-left py-2 text-slate-300 hover:text-white font-medium"
          >
            How It Works
          </button>
          <button
            onClick={() => handleNavClick('#know-rights')}
            className="block w-full text-left py-2 text-slate-300 hover:text-white font-medium"
          >
            Know Your Rights
          </button>
          <button
            onClick={() => handleNavClick('#legal-aid')}
            className="block w-full text-left py-2 text-slate-300 hover:text-white font-medium"
          >
            Legal Aid
          </button>
          <button
            onClick={() => handleNavClick('#search-case')}
            className="block w-full text-left py-2 text-slate-300 hover:text-white font-medium"
          >
            Search Case
          </button>
          {isAuthenticated && user ? (
            <div className="pt-2 border-t border-slate-800 space-y-2">
              <Link
                to={getDashboardRoute()}
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full py-2.5 bg-amber-500/20 text-amber-400 border border-amber-500/30 font-semibold rounded-lg flex items-center justify-center space-x-2 text-xs"
              >
                <User className="w-4 h-4" />
                <span>Go to {user.role} Dashboard</span>
              </Link>
              <button
                onClick={() => {
                  logout();
                  setIsMobileMenuOpen(false);
                }}
                className="w-full py-2 bg-slate-800 text-red-400 font-semibold rounded-lg flex items-center justify-center space-x-2 text-xs"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          ) : (
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                navigate('/login');
              }}
              className="w-full mt-2 py-2.5 bg-amber-600 text-slate-950 font-semibold rounded-lg flex items-center justify-center space-x-2 text-sm"
            >
              <LogIn className="w-4 h-4" />
              <span>Institutional Login</span>
            </button>
          )}
        </div>
      )}
    </header>
  );
};

export default Header;
