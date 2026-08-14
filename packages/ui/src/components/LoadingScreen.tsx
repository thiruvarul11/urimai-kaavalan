import React from 'react';

export interface LoadingScreenProps {
  label?: string;
  tamilLabel?: string;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({
  label = "Initializing Institutional Legal Framework...",
  tamilLabel = "உரிமை காவலன் — சட்ட பாதுகாப்பு மையம்"
}) => {
  return (
    <div className="fixed inset-0 bg-slate-900 text-white flex flex-col items-center justify-center p-6 z-50">
      <div className="flex flex-col items-center max-w-md text-center space-y-6">
        <div className="relative flex items-center justify-center">
          <div className="w-20 h-20 border-4 border-amber-500/20 border-t-amber-500 rounded-full animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center font-bold text-amber-400 text-lg">
            UK
          </div>
        </div>
        
        <div className="space-y-2">
          <h2 className="text-2xl font-bold tracking-tight text-white">{tamilLabel}</h2>
          <p className="text-sm text-slate-400">{label}</p>
        </div>

        <div className="w-48 bg-slate-800 h-1.5 rounded-full overflow-hidden">
          <div className="bg-amber-500 h-full w-2/3 animate-pulse rounded-full" />
        </div>
        
        <p className="text-xs text-slate-500">
          Human-Supervised Legal Technology • Official Platform Foundation
        </p>
      </div>
    </div>
  );
};
