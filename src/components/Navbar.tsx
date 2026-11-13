import React from 'react';
import { MessageSquare, BookOpen, Bell, RefreshCw, Globe, ShieldCheck } from 'lucide-react';
import { translations, SupportedLanguage } from '../data/translations';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  language: SupportedLanguage;
  setLanguage: (lang: SupportedLanguage) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentTab, setCurrentTab, language, setLanguage }) => {
  const t = translations[language] || translations.English;

  const languages: { code: SupportedLanguage; label: string; native: string }[] = [
    { code: 'English', label: 'English', native: 'English' },
    { code: 'Hindi', label: 'Hindi', native: 'हिंदी' },
    { code: 'Kannada', label: 'Kannada', native: 'ಕನ್ನಡ' },
    { code: 'Tamil', label: 'Tamil', native: 'தமிழ்' },
    { code: 'Telugu', label: 'Telugu', native: 'తెలుగు' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-2xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand / Logo */}
        <div
          className="flex items-center gap-3 cursor-pointer shrink-0"
          onClick={() => setCurrentTab('chat')}
        >
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold text-xl shadow-md">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-sm sm:text-base md:text-lg font-bold text-slate-900 dark:text-white tracking-tight leading-tight">
              {t.brandTitle}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
              {t.brandSubtitle}
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="hidden lg:flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
          <button
            onClick={() => setCurrentTab('chat')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              currentTab === 'chat'
                ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-2xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>{t.tabSolver}</span>
          </button>
          <button
            onClick={() => setCurrentTab('kb')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              currentTab === 'kb'
                ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-2xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>{t.tabKB}</span>
          </button>
          <button
            onClick={() => setCurrentTab('updates')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              currentTab === 'updates'
                ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-2xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Bell className="w-4 h-4" />
            <span>{t.tabUpdates}</span>
          </button>
          <button
            onClick={() => setCurrentTab('saved')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              currentTab === 'saved'
                ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-2xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <span>{t.tabSaved}</span>
          </button>
          <button
            onClick={() => setCurrentTab('admin')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              currentTab === 'admin'
                ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-2xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <RefreshCw className="w-4 h-4" />
            <span>{t.tabAdmin}</span>
          </button>
        </nav>

        {/* Language Selector on Top Right Corner */}
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value as SupportedLanguage)}
            className="text-xs sm:text-sm bg-indigo-50/70 dark:bg-slate-800 border border-indigo-200 dark:border-slate-700 rounded-xl px-3 py-2 text-indigo-900 dark:text-indigo-200 font-semibold focus:ring-2 focus:ring-indigo-500 outline-none cursor-pointer shadow-2xs"
            aria-label="Select Application Language"
          >
            {languages.map((l) => (
              <option key={l.code} value={l.code} className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">
                {l.native} ({l.label})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Mobile Nav Bar */}
      <div className="flex lg:hidden overflow-x-auto bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-800 px-4 py-2 gap-2 scrollbar-none">
        <button
          onClick={() => setCurrentTab('chat')}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap ${
            currentTab === 'chat' ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          {t.tabSolver}
        </button>
        <button
          onClick={() => setCurrentTab('kb')}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap ${
            currentTab === 'kb' ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          {t.tabKB}
        </button>
        <button
          onClick={() => setCurrentTab('updates')}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap ${
            currentTab === 'updates' ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          {t.tabUpdates}
        </button>
        <button
          onClick={() => setCurrentTab('saved')}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap ${
            currentTab === 'saved' ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          {t.tabSaved}
        </button>
        <button
          onClick={() => setCurrentTab('admin')}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap ${
            currentTab === 'admin' ? 'bg-indigo-600 text-white' : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          {t.tabAdmin}
        </button>
      </div>
    </header>
  );
};
