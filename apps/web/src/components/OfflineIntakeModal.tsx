import React, { useState, useEffect } from 'react';
import { Wifi, WifiOff, RefreshCw, CheckCircle2, Save, X, Plus } from 'lucide-react';
import { OfflineIntakePayload } from '@urimai-kaavalan/types';
import { useLanguage } from '../context/LanguageContext';

interface OfflineIntakeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCaseCreated?: (payload: OfflineIntakePayload) => void;
}

export const OfflineIntakeModal: React.FC<OfflineIntakeModalProps> = ({ isOpen, onClose, onCaseCreated }) => {
  const { t } = useLanguage();
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [prisonerName, setPrisonerName] = useState('');
  const [policeStation, setPoliceStation] = useState('');
  const [district, setDistrict] = useState('Chennai');
  const [firNumber, setFirNumber] = useState('');
  const [sections, setSections] = useState('Section 303 BNS');
  const [arrestDate, setArrestDate] = useState(new Date().toISOString().split('T')[0]);
  const [contactPhone, setContactPhone] = useState('');
  const [isSavedLocally, setIsSavedLocally] = useState(false);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const tempCaseId = `draft-${Date.now()}`;
    const payload: OfflineIntakePayload = {
      tempCaseId,
      prisonerName,
      policeStation,
      district,
      firNumber,
      sections,
      arrestDate,
      contactPhone,
    };

    // Save to localStorage draft queue
    const existingDrafts = JSON.parse(localStorage.getItem('urimai_offline_drafts') || '[]');
    existingDrafts.push({ ...payload, syncStatus: 'PENDING_SYNC', createdAt: new Date().toISOString() });
    localStorage.setItem('urimai_offline_drafts', JSON.stringify(existingDrafts));

    setIsSavedLocally(true);
    if (onCaseCreated) onCaseCreated(payload);

    setTimeout(() => {
      onClose();
      setIsSavedLocally(false);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-xl w-full p-6 space-y-6 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-amber-500/20 text-amber-400 rounded-lg">
              <Plus className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Undertrial Case Intake (Offline Supported)</h3>
              <p className="text-xs text-slate-400">Register new undertrial legal aid intake</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Connectivity Status Banner */}
        <div
          className={`p-3 rounded-xl border text-xs flex items-center justify-between ${
            isOnline ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-amber-500/10 border-amber-500/30 text-amber-400'
          }`}
        >
          <div className="flex items-center space-x-2">
            {isOnline ? <Wifi className="w-4 h-4" /> : <WifiOff className="w-4 h-4" />}
            <span className="font-bold">
              {isOnline ? 'ONLINE MODE — Synchronizes directly to Server' : 'OFFLINE MODE — Local Draft Intake Active'}
            </span>
          </div>
          <span className="text-[10px] uppercase font-extrabold px-2 py-0.5 rounded bg-slate-950">
            {isOnline ? 'Connected' : t('common.pendingSync')}
          </span>
        </div>

        {/* Intake Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-400 mb-1">Prisoner / Accused Name *</label>
              <input
                type="text"
                required
                value={prisonerName}
                onChange={(e) => setPrisonerName(e.target.value)}
                placeholder="e.g. Murugan S."
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-400 mb-1">Police Station *</label>
              <input
                type="text"
                required
                value={policeStation}
                onChange={(e) => setPoliceStation(e.target.value)}
                placeholder="e.g. B-1 North Beach PS"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-400 mb-1">District *</label>
              <select
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-amber-500"
              >
                <option value="Chennai">Chennai</option>
                <option value="Madurai">Madurai</option>
                <option value="Coimbatore">Coimbatore</option>
                <option value="Tiruchirappalli">Tiruchirappalli</option>
                <option value="Salem">Salem</option>
                <option value="Tirunelveli">Tirunelveli</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-400 mb-1">FIR Number</label>
              <input
                type="text"
                value={firNumber}
                onChange={(e) => setFirNumber(e.target.value)}
                placeholder="e.g. FIR-2026-00421"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-400 mb-1">Statutory Sections</label>
              <input
                type="text"
                value={sections}
                onChange={(e) => setSections(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-400 mb-1">Family Contact Phone *</label>
              <input
                type="tel"
                required
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          {isSavedLocally && (
            <div className="p-3 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-xl text-xs flex items-center space-x-2 font-bold">
              <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
              <span>Intake record saved locally! {t('common.pendingSync')}</span>
            </div>
          )}

          <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold rounded-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold rounded-lg flex items-center space-x-1.5 shadow-md"
            >
              <Save className="w-4 h-4" />
              <span>Save Intake Record</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
