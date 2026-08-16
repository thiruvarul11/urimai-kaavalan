import React, { useState } from 'react';
import { X, FileText, CheckCircle2, AlertCircle, Edit3, ShieldAlert } from 'lucide-react';
import { OCRProcessingResult } from '@urimai-kaavalan/types';
import { useLanguage } from '../context/LanguageContext';

interface DocumentOCRModalProps {
  isOpen: boolean;
  onClose: () => void;
  ocrResult: OCRProcessingResult;
  onConfirmSave: (confirmedFields: Record<string, string>) => void;
}

export const DocumentOCRModal: React.FC<DocumentOCRModalProps> = ({
  isOpen,
  onClose,
  ocrResult,
  onConfirmSave,
}) => {
  const { t } = useLanguage();
  const [fields, setFields] = useState<Record<string, string>>({
    prisonerName: ocrResult.extractedFields.prisonerName || '',
    firNumber: ocrResult.extractedFields.firNumber || '',
    policeStation: ocrResult.extractedFields.policeStation || '',
    sections: ocrResult.extractedFields.sections || '',
    arrestDate: ocrResult.extractedFields.arrestDate || '',
    courtName: ocrResult.extractedFields.courtName || '',
    cnrNumber: ocrResult.extractedFields.cnrNumber || '',
  });

  if (!isOpen) return null;

  const handleChange = (key: string, val: string) => {
    setFields((prev) => ({ ...prev, [key]: val }));
  };

  const handleSave = () => {
    onConfirmSave(fields);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-3xl w-full p-6 space-y-6 shadow-2xl overflow-y-auto max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-amber-500/20 text-amber-400 rounded-lg">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">{t('ocr.title')}</h3>
              <p className="text-xs text-amber-400 flex items-center space-x-1 mt-0.5 font-medium">
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>{t('ocr.notice')}</span>
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* AI Summary Banner */}
        <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">AI Extracted Plain-Language Summary</span>
          <p className="text-xs text-slate-200">{ocrResult.summary}</p>
        </div>

        {/* Editable Extracted Fields Grid */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center space-x-1.5">
            <Edit3 className="w-4 h-4 text-amber-400" />
            <span>Verify & Edit Extracted Case Metadata</span>
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-400 mb-1">Accused / Prisoner Name</label>
              <input
                type="text"
                value={fields.prisonerName}
                onChange={(e) => handleChange('prisonerName', e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-400 mb-1">FIR Number</label>
              <input
                type="text"
                value={fields.firNumber}
                onChange={(e) => handleChange('firNumber', e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-400 mb-1">Police Station</label>
              <input
                type="text"
                value={fields.policeStation}
                onChange={(e) => handleChange('policeStation', e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-400 mb-1">Statutory Sections (BNS/BNSS/IPC)</label>
              <input
                type="text"
                value={fields.sections}
                onChange={(e) => handleChange('sections', e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-400 mb-1">Arrest / Custody Date</label>
              <input
                type="text"
                value={fields.arrestDate}
                onChange={(e) => handleChange('arrestDate', e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-400 mb-1">CNR / Case Number</label>
              <input
                type="text"
                value={fields.cnrNumber}
                onChange={(e) => handleChange('cnrNumber', e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-800">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-lg"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-5 py-2 bg-amber-600 hover:bg-amber-500 text-slate-950 text-xs font-bold rounded-lg flex items-center space-x-1.5 shadow-md"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{t('ocr.confirmSave')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
