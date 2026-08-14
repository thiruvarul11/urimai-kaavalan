import React from 'react';

export interface BannerProps {
  message?: string;
  type?: 'demo' | 'warning' | 'info';
}

export const Banner: React.FC<BannerProps> = ({
  message = "DEMONSTRATION ENVIRONMENT — SYNTHETIC DATA — NOT A REAL CASE",
  type = "demo"
}) => {
  const bgStyles = type === 'demo'
    ? 'bg-amber-600 text-white'
    : type === 'warning'
    ? 'bg-red-600 text-white'
    : 'bg-slate-800 text-white';

  return (
    <div className={`w-full py-2 px-4 text-center text-xs sm:text-sm font-semibold tracking-wider uppercase shadow-sm ${bgStyles}`}>
      <div className="max-w-7xl mx-auto flex items-center justify-center space-x-2">
        <span className="inline-block w-2 h-2 rounded-full bg-white animate-pulse" />
        <span>{message}</span>
      </div>
    </div>
  );
};
