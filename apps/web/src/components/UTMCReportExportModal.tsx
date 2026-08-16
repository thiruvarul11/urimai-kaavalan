import React, { useState } from 'react';
import { Download, FileSpreadsheet, X, CheckCircle2, ShieldCheck, Printer } from 'lucide-react';
import { UTMCReportItem } from '@urimai-kaavalan/types';

interface UTMCReportExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: UTMCReportItem[];
  district: string;
}

export const UTMCReportExportModal: React.FC<UTMCReportExportModalProps> = ({
  isOpen,
  onClose,
  items,
  district,
}) => {
  const [format, setFormat] = useState<'CSV' | 'JSON' | 'PRINT'>('CSV');
  const [isExporting, setIsExporting] = useState(false);
  const [exportComplete, setExportComplete] = useState(false);

  if (!isOpen) return null;

  const handleExport = () => {
    setIsExporting(true);

    setTimeout(() => {
      if (format === 'CSV') {
        const headers = 'Case Number,Prisoner Name,Custody Number,District,Offense Sections,Custody Days,Bail Status,Priority,Recommendation\n';
        const rows = items
          .map(
            (i) =>
              `"${i.caseNumber}","${i.prisonerName}","${i.custodyNumber}","${i.district}","${i.offenseSections}",${i.custodyDays},"${i.bailStatus}","${i.priority}","${i.recommendation}"`
          )
          .join('\n');

        const blob = new Blob([headers + rows], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `UTMC_Quarterly_Report_${district}_2026.csv`;
        a.click();
      } else if (format === 'JSON') {
        const blob = new Blob([JSON.stringify(items, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `UTMC_Quarterly_Report_${district}_2026.json`;
        a.click();
      } else {
        window.print();
      }

      setIsExporting(false);
      setExportComplete(true);
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full p-6 space-y-6 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-amber-500/20 text-amber-400 rounded-lg">
              <FileSpreadsheet className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Undertrial Review Committee (UTMC) Export</h3>
              <p className="text-xs text-slate-400">Quarterly Legal Aid & Statutory Bail Review Report • {district} District</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Report Stats */}
        <div className="grid grid-cols-3 gap-3 bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs">
          <div>
            <span className="text-slate-400 font-bold uppercase text-[10px]">Total Cases Included</span>
            <p className="text-lg font-bold text-white">{items.length} Undertrials</p>
          </div>
          <div>
            <span className="text-slate-400 font-bold uppercase text-[10px]">Critical Urgency</span>
            <p className="text-lg font-bold text-red-400">
              {items.filter((i) => i.priority === 'CRITICAL').length} Cases
            </p>
          </div>
          <div>
            <span className="text-slate-400 font-bold uppercase text-[10px]">Section 479 Eligible</span>
            <p className="text-lg font-bold text-emerald-400">
              {items.filter((i) => i.bailStatus === 'ELIGIBLE').length} Cases
            </p>
          </div>
        </div>

        {/* Format Selection */}
        <div className="space-y-2">
          <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">Select Export Format:</label>
          <div className="grid grid-cols-3 gap-3 text-xs">
            <button
              onClick={() => setFormat('CSV')}
              className={`p-3 rounded-xl border font-bold flex items-center justify-center space-x-2 ${
                format === 'CSV' ? 'bg-amber-500 text-slate-950 border-amber-400' : 'bg-slate-950 text-slate-300 border-slate-800'
              }`}
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>CSV Spreadsheet</span>
            </button>

            <button
              onClick={() => setFormat('JSON')}
              className={`p-3 rounded-xl border font-bold flex items-center justify-center space-x-2 ${
                format === 'JSON' ? 'bg-amber-500 text-slate-950 border-amber-400' : 'bg-slate-950 text-slate-300 border-slate-800'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>JSON Data</span>
            </button>

            <button
              onClick={() => setFormat('PRINT')}
              className={`p-3 rounded-xl border font-bold flex items-center justify-center space-x-2 ${
                format === 'PRINT' ? 'bg-amber-500 text-slate-950 border-amber-400' : 'bg-slate-950 text-slate-300 border-slate-800'
              }`}
            >
              <Printer className="w-4 h-4" />
              <span>Printable Report</span>
            </button>
          </div>
        </div>

        {exportComplete && (
          <div className="p-3 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-xl text-xs flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
            <span>UTMC Report exported successfully! Ready for District Judge & DLSA Authority Review.</span>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-800 text-xs">
          <button onClick={onClose} className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold rounded-lg">
            Close
          </button>
          <button
            onClick={handleExport}
            disabled={isExporting}
            className="px-5 py-2 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold rounded-lg flex items-center space-x-2 shadow-md"
          >
            <Download className="w-4 h-4" />
            <span>{isExporting ? 'Generating Report...' : `Export UTMC Report (${format})`}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
