import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'info';
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, type = 'success', onClose }) => {
  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-sm w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 shadow-xl flex items-start gap-3 transition-all animate-in fade-in slide-in-from-bottom-4">
      {type === 'success' && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />}
      {type === 'error' && <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />}
      {type === 'info' && <Info className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />}
      <div className="flex-1 text-xs text-slate-800 dark:text-slate-200 font-medium leading-relaxed">
        {message}
      </div>
      <button
        onClick={onClose}
        className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 p-1 rounded-lg cursor-pointer"
        aria-label="Close Notification"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
