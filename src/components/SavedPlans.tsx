import React, { useState, useEffect } from 'react';
import {
  Bookmark,
  Bell,
  Trash2,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { translations, SupportedLanguage } from '../data/translations';

interface SavedPlansProps {
  language: SupportedLanguage;
  savedPlans: any[];
  onRemovePlan: (index: number) => void;
}

export const SavedPlans: React.FC<SavedPlansProps> = ({ language, savedPlans, onRemovePlan }) => {
  const t = translations[language] || translations.English;

  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [checkingDeadlines, setCheckingDeadlines] = useState(false);
  const [deadlineUpdates, setDeadlineUpdates] = useState<{ [key: string]: any }>({});
  const [criticalNotifications, setCriticalNotifications] = useState<string[]>([]);

  useEffect(() => {
    if (savedPlans.length > 0) {
      runDeadlineCheck();
    }
  }, [savedPlans.length]);

  const runDeadlineCheck = async () => {
    if (savedPlans.length === 0) return;
    setCheckingDeadlines(true);
    try {
      const res = await fetch('/api/check-deadlines', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ savedSchemes: savedPlans }),
      });
      const data = await res.json();
      if (data.success && data.updates) {
        const updateMap: { [key: string]: any } = {};
        const criticalAlerts: string[] = [];

        data.updates.forEach((u: any) => {
          updateMap[u.id] = u;
          if (u.isCriticalChange || u.status === 'closing_soon') {
            criticalAlerts.push(
              `⚠️ ${u.schemeTitle}: ${u.changeSummary || 'Deadline updated'} (Deadline: ${u.deadlineDate})`
            );
          }
        });

        setDeadlineUpdates(updateMap);
        setCriticalNotifications(criticalAlerts);
      }
    } catch (err) {
      console.error('Automated deadline check failed:', err);
    } finally {
      setCheckingDeadlines(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      {/* Title & Automated Notifications Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            {t.savedTitle}
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {t.savedDesc}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={runDeadlineCheck}
            disabled={checkingDeadlines || savedPlans.length === 0}
            className="flex items-center gap-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-indigo-500 text-slate-800 dark:text-slate-200 text-xs font-semibold px-3 py-2 rounded-xl transition-colors shadow-2xs disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${checkingDeadlines ? 'animate-spin text-indigo-600' : ''}`} />
            <span>{checkingDeadlines ? t.checkingLive : t.checkDeadlines}</span>
          </button>

          <button
            onClick={() => setNotificationsEnabled(!notificationsEnabled)}
            className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl border transition-colors shadow-2xs cursor-pointer ${
              notificationsEnabled
                ? 'bg-indigo-50 dark:bg-indigo-950/80 border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300'
                : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500'
            }`}
          >
            <Bell className="w-3.5 h-3.5" />
            <span>
              {t.alertsLabel}: {notificationsEnabled ? 'ON' : 'OFF'}
            </span>
          </button>
        </div>
      </div>

      {/* Critical Notification Banner */}
      {criticalNotifications.length > 0 && notificationsEnabled && (
        <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 rounded-2xl p-4 space-y-2">
          <div className="flex items-center gap-2 text-amber-900 dark:text-amber-200 font-bold text-sm">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
            <span>{t.criticalDeadlineAlert}</span>
          </div>
          <ul className="space-y-1.5 pl-6 list-disc text-xs text-amber-900 dark:text-amber-200 font-medium">
            {criticalNotifications.map((notif, idx) => (
              <li key={idx}>{notif}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Saved Plans List */}
      {savedPlans.length === 0 ? (
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-12 text-center space-y-3 shadow-2xs">
          <Bookmark className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto" />
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">{t.noSavedPlansTitle}</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto leading-relaxed">
            {t.noSavedPlansDesc}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {savedPlans.map((plan, index) => {
            const planKey = plan.responseTitle || plan.name;
            const deadlineInfo = deadlineUpdates[planKey];

            return (
              <div
                key={index}
                className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 shadow-2xs space-y-4 relative hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-semibold px-2.5 py-0.5 bg-indigo-50 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 rounded-full border border-indigo-100 dark:border-indigo-900 capitalize">
                        {plan.classification || 'Scheme'}
                      </span>
                      <span className="text-xs text-slate-400">· {t.automatedUpdatesActive}</span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">
                      {plan.responseTitle || plan.name}
                    </h3>
                  </div>

                  <button
                    onClick={() => onRemovePlan(index)}
                    className="text-slate-400 hover:text-rose-600 p-2 rounded-lg transition-colors cursor-pointer"
                    title={t.removePlanTooltip}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Live Deadline Status pill */}
                {deadlineInfo && (
                  <div
                    className={`p-3 rounded-xl border text-xs flex items-center justify-between ${
                      deadlineInfo.isCriticalChange || deadlineInfo.status === 'closing_soon'
                        ? 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 text-rose-900 dark:text-rose-200 font-semibold'
                        : 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 text-emerald-900 dark:text-emerald-200'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>
                        <strong>{t.deadlineStatus}</strong> {deadlineInfo.deadlineDate}
                      </span>
                    </div>
                    <span>{deadlineInfo.changeSummary}</span>
                  </div>
                )}

                {/* Eligibility Summary */}
                <div className="bg-slate-50 dark:bg-slate-900/60 rounded-xl p-3.5 space-y-1.5 text-xs text-slate-700 dark:text-slate-300 border border-slate-100 dark:border-slate-800">
                  <p className="font-bold text-slate-500 uppercase tracking-wider">{t.whoIsEligible}</p>
                  <p className="leading-relaxed">{plan.eligibilitySection}</p>
                </div>

                {/* Checklist Preview */}
                {plan.documentsChecklist?.length > 0 && (
                  <div>
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
                      {t.requiredDocuments}
                    </h4>
                    <ul className="space-y-1">
                      {plan.documentsChecklist.slice(0, 4).map((doc: string, dIdx: number) => (
                        <li key={dIdx} className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>{doc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Footer bar */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 text-indigo-600 dark:text-indigo-400 font-medium">
                    <ShieldCheck className="w-4 h-4" />
                    <span>{t.automatedUpdatesActive}</span>
                  </div>

                  {plan.sourceLinks?.[0]?.url && (
                    <a
                      href={plan.sourceLinks[0].url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs bg-slate-100 dark:bg-slate-700 hover:bg-indigo-50 dark:hover:bg-slate-600 text-indigo-600 dark:text-indigo-300 px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1 transition-colors"
                    >
                      <span>{t.visitPortal}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
