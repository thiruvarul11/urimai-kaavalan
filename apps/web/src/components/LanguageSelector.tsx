import React, { useState, useRef, useEffect } from 'react';
import { Globe, ChevronDown, Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SupportedLanguage } from '@urimai-kaavalan/types';

export const LanguageSelector: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const { language, setLanguage, languageOptions } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentOption = languageOptions.find((opt) => opt.code === language) || languageOptions[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (code: SupportedLanguage) => {
    setLanguage(code);
    setIsOpen(false);
  };

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center space-x-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500 ${
          compact ? 'px-2.5 py-1.5 text-xs' : 'px-3 py-2 text-xs font-semibold'
        }`}
        aria-label="Select Language"
      >
        <Globe className="w-4 h-4 text-amber-400" />
        <span className="font-medium">{currentOption.nativeName}</span>
        <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
      </button>

      {isOpen && (
        <div className="origin-top-right absolute right-0 mt-2 w-48 rounded-xl shadow-2xl bg-slate-900 border border-slate-800 ring-1 ring-black ring-opacity-5 z-50 py-1 max-h-72 overflow-y-auto">
          <div className="px-3 py-2 border-b border-slate-800 text-[10px] uppercase font-bold text-slate-400 tracking-wider">
            Select Language / மொழி
          </div>
          {languageOptions.map((option) => (
            <button
              key={option.code}
              onClick={() => handleSelect(option.code)}
              className={`w-full text-left px-4 py-2.5 text-xs flex items-center justify-between hover:bg-slate-800 transition-colors ${
                option.code === language ? 'text-amber-400 font-bold bg-amber-500/10' : 'text-slate-300'
              }`}
            >
              <div className="flex items-center space-x-2">
                <span>{option.flag}</span>
                <span>{option.nativeName}</span>
                <span className="text-[10px] text-slate-500">({option.name})</span>
              </div>
              {option.code === language && <Check className="w-3.5 h-3.5 text-amber-400" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
