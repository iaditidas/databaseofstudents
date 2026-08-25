import React from 'react';

const Loader = ({ count = 6 }) => {
  return (
    <div className="space-y-4">
      {/* Desktop Skeleton Table */}
      <div className="hidden md:block overflow-hidden rounded-2xl glass-panel border border-slate-800 p-6 space-y-4">
        <div className="h-6 bg-slate-800/60 rounded-lg w-1/4 animate-pulse"></div>
        <div className="space-y-3 pt-2">
          {Array.from({ length: count }).map((_, i) => (
            <div key={i} className="flex items-center justify-between gap-4 py-3 border-b border-slate-800/40">
              <div className="h-5 bg-slate-800/80 rounded w-28 animate-pulse"></div>
              <div className="h-5 bg-slate-800/80 rounded w-44 animate-pulse"></div>
              <div className="h-6 bg-slate-800/80 rounded-full w-16 animate-pulse"></div>
              <div className="h-6 bg-slate-800/80 rounded-lg w-20 animate-pulse"></div>
              <div className="h-5 bg-slate-800/80 rounded w-36 animate-pulse"></div>
              <div className="h-5 bg-slate-800/80 rounded w-28 animate-pulse"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile Skeleton Cards */}
      <div className="grid grid-cols-1 gap-4 md:hidden">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="glass-card rounded-2xl p-5 border border-slate-800 space-y-3 animate-pulse">
            <div className="flex justify-between items-center">
              <div className="h-4 bg-slate-800 rounded w-24"></div>
              <div className="h-6 bg-slate-800 rounded-full w-16"></div>
            </div>
            <div className="h-6 bg-slate-800 rounded w-3/4"></div>
            <div className="h-4 bg-slate-800 rounded w-1/2"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Loader;
