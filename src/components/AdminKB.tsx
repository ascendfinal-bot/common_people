import React, { useState, useEffect } from 'react';
import { RefreshCw, ShieldCheck, Sparkles, CheckCircle2, Database, Terminal, Calendar, AlertCircle } from 'lucide-react';

export const AdminKB: React.FC = () => {
  const [updating, setUpdating] = useState(false);
  const [resultMessage, setResultMessage] = useState('');
  const [kbList, setKbList] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/kb')
      .then((res) => res.json())
      .then((data) => setKbList(data))
      .catch((err) => console.error(err));
  }, []);

  const handleUpdateKB = async () => {
    setUpdating(true);
    setResultMessage('');
    try {
      const res = await fetch('/api/kb/update', { method: 'POST' });
      const data = await res.json();
      if (data.success) {
        const extra = data.aiStatus?.notice ? ` (${data.aiStatus.notice})` : '';
        setResultMessage(`${data.message || 'Knowledge base refreshed!'}${extra}`);
        if (data.kb) setKbList(data.kb);
      } else {
        setResultMessage('Failed to update knowledge base: ' + (data.error || 'Unknown error'));
      }
    } catch (err) {
      console.error(err);
      setResultMessage('Network error while updating knowledge base.');
    } finally {
      setUpdating(false);
    }
  };

  const isOlderThan30Days = (dateStr: string) => {
    if (!dateStr) return true;
    const diffTime = Math.abs(new Date().getTime() - new Date(dateStr).getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 30;
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      {/* Admin Panel Header */}
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 sm:p-8 shadow-2xs space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/80 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0">
            <Database className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
              Admin Knowledge Base Refresher (update_kb)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Re-fetches official government & university portals and refreshes the knowledge base with live Google Search grounding.
            </p>
          </div>
        </div>

        <div className="bg-slate-50 dark:bg-slate-900/60 rounded-xl p-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300 space-y-2 border border-slate-100 dark:border-slate-800">
          <p className="font-bold text-xs text-slate-500 uppercase tracking-wider">Automated Verification Protocol</p>
          <p className="leading-relaxed">
            Running this script queries the Gemini API with Google Search grounding for each knowledge base entry, extracts updated official portal links, verifies eligibility thresholds and deadlines, and updates the <code className="bg-slate-200 dark:bg-slate-800 px-1.5 py-0.5 rounded text-xs">last_verified</code> timestamp.
          </p>
          <div className="pt-2 flex items-center gap-2 text-xs font-mono text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/80 p-2.5 rounded-lg">
            <Terminal className="w-4 h-4 text-indigo-500 shrink-0" />
            <span>CLI Command: npm run update-kb</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={handleUpdateKB}
            disabled={updating}
            className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-semibold px-6 py-3 rounded-xl flex items-center gap-2 shadow-sm transition-all text-xs sm:text-sm cursor-pointer"
          >
            <RefreshCw className={`w-4 h-4 ${updating ? 'animate-spin' : ''}`} />
            <span>{updating ? 'Verifying & Updating All Entries...' : 'Run update_kb Script'}</span>
          </button>
        </div>

        {resultMessage && (
          <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 rounded-xl p-4 text-emerald-900 dark:text-emerald-200 text-xs sm:text-sm flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span className="font-medium">{resultMessage}</span>
          </div>
        )}
      </div>

      {/* Current Knowledge Base Entries Status */}
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 shadow-2xs space-y-4">
        <h3 className="font-bold text-base text-slate-900 dark:text-white">
          Knowledge Base Entries Status ({kbList.length} items)
        </h3>
        <div className="space-y-3">
          {kbList.map((item) => {
            const isStale = isOlderThan30Days(item.last_verified);
            return (
              <div
                key={item.id}
                className="p-3.5 rounded-xl border border-slate-100 dark:border-slate-700/80 bg-slate-50/50 dark:bg-slate-900/40 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
              >
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm">
                    {item.name}
                  </h4>
                  <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 mt-0.5">
                    <span className="capitalize">{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate max-w-xs">{item.official_link}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <div className="flex items-center gap-1.5 font-medium text-slate-600 dark:text-slate-300">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>Last verified: {item.last_verified}</span>
                  </div>
                  {isStale ? (
                    <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 border border-amber-300">
                      Older than 30d (Will use live source)
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300">
                      Fresh & Verified
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
