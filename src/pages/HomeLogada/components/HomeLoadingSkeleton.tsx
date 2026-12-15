import React from 'react';

export default function HomeLoadingSkeleton() {
  return (
    <div className="space-y-4 animate-pulse" aria-label="Carregando bolões" role="status">
      <div className="md:hidden space-y-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="p-4 bg-brand-surface border border-brand-line rounded-2xl space-y-3">
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <div className="w-7 h-7 rounded-lg bg-brand-surface-2"></div>
                <div className="w-32 h-4 bg-brand-surface-2 rounded"></div>
              </div>
              <div className="w-16 h-4 bg-brand-surface-2 rounded-full"></div>
            </div>
            <div className="grid grid-cols-4 gap-2 bg-brand-surface-2 p-2.5 rounded-xl">
              <div className="h-6 bg-brand-surface rounded"></div>
              <div className="h-6 bg-brand-surface rounded"></div>
              <div className="h-6 bg-brand-surface rounded"></div>
              <div className="h-6 bg-brand-surface rounded"></div>
            </div>
            <div className="flex items-center justify-between gap-4">
              <div className="flex-1 h-2 bg-brand-surface-2 rounded-full"></div>
              <div className="w-20 h-7 bg-brand-surface-2 rounded-lg"></div>
            </div>
          </div>
        ))}
      </div>

      <div className="hidden md:block bg-brand-surface border border-brand-line rounded-2xl p-6 space-y-4">
        <div className="h-6 bg-brand-surface-2 rounded w-1/4"></div>
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-12 bg-brand-surface-2 rounded-xl flex items-center px-4 gap-6">
              <div className="w-8 h-8 rounded-lg bg-brand-surface"></div>
              <div className="w-48 h-4 bg-brand-surface rounded"></div>
              <div className="w-24 h-4 bg-brand-surface rounded"></div>
              <div className="w-24 h-4 bg-brand-surface rounded"></div>
              <div className="flex-1"></div>
              <div className="w-24 h-8 bg-brand-surface rounded-xl"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
