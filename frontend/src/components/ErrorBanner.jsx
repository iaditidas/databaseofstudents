import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

const ErrorBanner = ({ message, onRetry }) => {
  return (
    <div className="p-6 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-300 glass-panel flex flex-col sm:flex-row items-center justify-between gap-4 animate-fade-in my-6">
      <div className="flex items-center gap-3">
        <div className="p-3 rounded-xl bg-rose-500/20 text-rose-400">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <div>
          <h4 className="font-bold text-slate-100">Database Connection / API Error</h4>
          <p className="text-xs text-rose-300/90 mt-0.5">{message || 'Unable to communicate with Lovely University backend API server.'}</p>
        </div>
      </div>
      {onRetry && (
        <button
          onClick={onRetry}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold transition-all shadow-md shadow-rose-500/20 cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" /> Retry Request
        </button>
      )}
    </div>
  );
};

export default ErrorBanner;
