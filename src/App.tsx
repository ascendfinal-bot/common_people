/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { ChatSolver } from './components/ChatSolver';
import { KnowledgeBaseExplorer } from './components/KnowledgeBaseExplorer';
import { LatestUpdates } from './components/LatestUpdates';
import { SavedPlans } from './components/SavedPlans';
import { AdminKB } from './components/AdminKB';
import { Toast } from './components/Toast';
import { ShieldAlert } from 'lucide-react';
import { translations, SupportedLanguage } from './data/translations';

export default function App() {
  const [currentTab, setCurrentTab] = useState('chat');
  const [language, setLanguage] = useState<SupportedLanguage>(() => {
    try {
      const stored = localStorage.getItem('common_people_ai_lang');
      return (stored as SupportedLanguage) || 'English';
    } catch {
      return 'English';
    }
  });

  const [savedPlans, setSavedPlans] = useState<any[]>(() => {
    try {
      const local = localStorage.getItem('common_people_ai_saved_plans');
      return local ? JSON.parse(local) : [];
    } catch {
      return [];
    }
  });

  // Non-blocking in-app toast notification state (no window.alert in iframe)
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast((current) => (current?.message === message ? null : current));
    }, 4000);
  };

  const t = translations[language] || translations.English;

  useEffect(() => {
    try {
      localStorage.setItem('common_people_ai_lang', language);
    } catch (e) {
      console.error(e);
    }
  }, [language]);

  useEffect(() => {
    try {
      localStorage.setItem('common_people_ai_saved_plans', JSON.stringify(savedPlans));
    } catch (e) {
      console.error(e);
    }
  }, [savedPlans]);

  const handleSavePlan = (plan: any) => {
    if (!savedPlans.some((p) => p.responseTitle === plan.responseTitle)) {
      setSavedPlans([plan, ...savedPlans]);
      showToast(t.savedAlertSuccess, 'success');
    } else {
      showToast(t.alreadySaved, 'info');
    }
  };

  const handleRemovePlan = (index: number) => {
    const updated = [...savedPlans];
    updated.splice(index, 1);
    setSavedPlans(updated);
    showToast('Plan removed from saved list.', 'info');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      <Navbar
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        language={language}
        setLanguage={setLanguage}
      />

      <main className="flex-1 pb-16">
        {currentTab === 'chat' && (
          <ChatSolver
            language={language}
            setLanguage={setLanguage}
            onSavePlan={handleSavePlan}
            onNotify={(msg, type) => showToast(msg, type)}
          />
        )}
        {currentTab === 'kb' && (
          <KnowledgeBaseExplorer
            language={language}
            onNotify={(msg) => showToast(msg, 'success')}
          />
        )}
        {currentTab === 'updates' && <LatestUpdates language={language} />}
        {currentTab === 'saved' && (
          <SavedPlans
            language={language}
            savedPlans={savedPlans}
            onRemovePlan={handleRemovePlan}
          />
        )}
        {currentTab === 'admin' && <AdminKB />}
      </main>

      {/* Global Toast Notification */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Global Footer Notice */}
      <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-3.5 px-4 text-center text-xs text-slate-600 dark:text-slate-400">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2">
          <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0" />
          <span className="font-medium">{t.disclaimerNotice}</span>
        </div>
      </footer>
    </div>
  );
}
