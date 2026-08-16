import React, { useState } from 'react';
import { Scale, AlertTriangle, CheckCircle2, Info, ShieldCheck, UserCheck, RefreshCw, FileText } from 'lucide-react';
import { BailAssessmentResult } from '@urimai-kaavalan/types';
import { useLanguage } from '../context/LanguageContext';

interface BailEligibilityCardProps {
  assessment: BailAssessmentResult;
  onRefresh?: () => void;
  onReviewSignoff?: (status: 'APPROVED' | 'REJECTED', notes: string) => void;
  canReview?: boolean;
}

export const BailEligibilityCard: React.FC<BailEligibilityCardProps> = ({
  assessment,
  onRefresh,
  onReviewSignoff,
  canReview = false,
}) => {
  const { t } = useLanguage();
  const [reviewNotes, setReviewNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const getStatusBadge = () => {
    switch (assessment.eligibilityStatus) {
      case 'ELIGIBLE':
        return (
          <div className="flex items-center space-x-2 px-3 py-1 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-lg text-xs font-bold">
            <CheckCircle2 className="w-4 h-4" />
            <span>{t('bail.status.ELIGIBLE')}</span>
          </div>
        );
      case 'POTENTIALLY_ELIGIBLE':
        return (
          <div className="flex items-center space-x-2 px-3 py-1 bg-amber-500/20 text-amber-400 border border-amber-500/30 rounded-lg text-xs font-bold">
            <AlertTriangle className="w-4 h-4" />
            <span>{t('bail.status.POTENTIALLY_ELIGIBLE')}</span>
          </div>
        );
      case 'REQUIRES_HUMAN_REVIEW':
        return (
          <div className="flex items-center space-x-2 px-3 py-1 bg-red-500/20 text-red-400 border border-red-500/30 rounded-lg text-xs font-bold">
            <ShieldCheck className="w-4 h-4" />
            <span>{t('bail.status.REQUIRES_HUMAN_REVIEW')}</span>
          </div>
        );
      default:
        return (
          <div className="flex items-center space-x-2 px-3 py-1 bg-slate-800 text-slate-400 border border-slate-700 rounded-lg text-xs font-bold">
            <Info className="w-4 h-4" />
            <span>{t('bail.status.NOT_CURRENTLY_FLAGGED')}</span>
          </div>
        );
    }
  };

  const handleSignoff = async (status: 'APPROVED' | 'REJECTED') => {
    if (!onReviewSignoff) return;
    setIsSubmitting(true);
    try {
      await onReviewSignoff(status, reviewNotes);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-6 shadow-xl">
      {/* Header & Status */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Scale className="w-5 h-5 text-amber-400" />
            <h3 className="text-lg font-bold text-white">{t('bail.title')}</h3>
          </div>
          <p className="text-xs text-slate-400 mt-1">{t('bail.disclaimer')}</p>
        </div>

        <div className="flex items-center space-x-3">
          {getStatusBadge()}
          {onRefresh && (
            <button
              onClick={onRefresh}
              className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-semibold flex items-center space-x-1"
              title={t('bail.runAssessment')}
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Confidence & Statutory Reference */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs">
        <div>
          <span className="text-slate-400 uppercase tracking-wider text-[10px] font-bold">{t('bail.confidence')}</span>
          <div className="flex items-center space-x-2 mt-1">
            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
              <div
                className={`h-full ${
                  assessment.confidenceBand === 'HIGH'
                    ? 'bg-emerald-500'
                    : assessment.confidenceBand === 'MEDIUM'
                    ? 'bg-amber-500'
                    : 'bg-red-500'
                }`}
                style={{ width: `${Math.round(assessment.confidenceScore * 100)}%` }}
              />
            </div>
            <span className="font-bold text-white">{Math.round(assessment.confidenceScore * 100)}% ({assessment.confidenceBand})</span>
          </div>
        </div>

        <div>
          <span className="text-slate-400 uppercase tracking-wider text-[10px] font-bold">{t('bail.statutoryRef')}</span>
          <p className="font-semibold text-amber-400 mt-1 flex items-center space-x-1">
            <FileText className="w-3.5 h-3.5" />
            <span>{assessment.statutoryRef}</span>
          </p>
        </div>

        <div>
          <span className="text-slate-400 uppercase tracking-wider text-[10px] font-bold">Detention Served</span>
          <p className="font-semibold text-white mt-1">
            {assessment.custodyDaysServed} days in judicial custody
          </p>
        </div>
      </div>

      {/* Explainable Factor Checklist */}
      <div className="space-y-3">
        <h4 className="text-xs uppercase font-bold text-slate-400 tracking-wider">{t('bail.reasons')}</h4>
        <div className="space-y-2">
          {assessment.factors.map((factor, idx) => (
            <div
              key={idx}
              className={`p-3 rounded-lg border text-xs flex items-start space-x-3 ${
                factor.status === 'MET'
                  ? 'bg-emerald-500/10 border-emerald-500/20 text-slate-200'
                  : factor.status === 'ATTENTION'
                  ? 'bg-amber-500/10 border-amber-500/20 text-slate-200'
                  : 'bg-slate-800/50 border-slate-700 text-slate-400'
              }`}
            >
              <div className="mt-0.5">
                {factor.status === 'MET' ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                ) : factor.status === 'ATTENTION' ? (
                  <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0" />
                ) : (
                  <Info className="w-4 h-4 text-slate-500 flex-shrink-0" />
                )}
              </div>
              <div className="flex-1 space-y-0.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white">{factor.title}</span>
                  {factor.sourceRef && (
                    <span className="text-[10px] text-amber-400 font-mono bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20">
                      {factor.sourceRef}
                    </span>
                  )}
                </div>
                <p className="text-slate-300">{factor.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recommended Action */}
      <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-xl space-y-1">
        <span className="text-[10px] uppercase font-bold text-amber-400 tracking-wider">{t('bail.recommendedAction')}</span>
        <p className="text-xs font-semibold text-white">{assessment.recommendedAction}</p>
      </div>

      {/* Human Reviewer Signoff Interface */}
      {canReview && (
        <div className="pt-4 border-t border-slate-800 space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-slate-300">
            <span>Human Legal Reviewer Signoff</span>
            <span className="px-2 py-0.5 bg-slate-800 text-amber-400 border border-slate-700 rounded text-[10px]">
              STATUS: {assessment.humanReviewStatus}
            </span>
          </div>

          <textarea
            value={reviewNotes}
            onChange={(e) => setReviewNotes(e.target.value)}
            placeholder="Add reviewer notes or override justification..."
            className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
            rows={2}
          />

          <div className="flex items-center space-x-3">
            <button
              onClick={() => handleSignoff('APPROVED')}
              disabled={isSubmitting}
              className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold rounded-lg text-xs transition-colors flex items-center space-x-1.5"
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Approve AI Recommendation</span>
            </button>
            <button
              onClick={() => handleSignoff('REJECTED')}
              disabled={isSubmitting}
              className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-red-400 font-bold rounded-lg text-xs transition-colors"
            >
              Reject / Override
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
