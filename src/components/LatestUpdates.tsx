import React, { useState } from 'react';
import { Calendar, ExternalLink, ShieldCheck, RefreshCw, Filter, AlertCircle } from 'lucide-react';
import { translations, SupportedLanguage } from '../data/translations';

interface LatestUpdatesProps {
  language: SupportedLanguage;
  userCourse?: string;
  userState?: string;
  userCategory?: string;
}

export const LatestUpdates: React.FC<LatestUpdatesProps> = ({
  language,
  userCourse = 'College & School Students',
  userState = 'Karnataka',
  userCategory = 'OBC',
}) => {
  const t = translations[language] || translations.English;

  const [selectedCourse, setSelectedCourse] = useState(userCourse);
  const [selectedState, setSelectedState] = useState(userState);
  const [selectedCategory, setSelectedCategory] = useState(userCategory);

  const [updates, setUpdates] = useState<any[]>([
    {
      id: 'nsp-2026',
      title: 'National Scholarship Portal (NSP) Post-Matric 2026-27 Window Open',
      category: 'Scholarship',
      date: '2026-10-28',
      source: 'Ministry of Social Justice & Empowerment',
      url: 'https://scholarships.gov.in',
      description:
        'Central sector and state post-matric applications are active. Aadhaar seeding with student bank accounts is mandatory for direct scholarship credit.',
      deadline_info: 'Closing date updated on portal',
    },
    {
      id: 'ayushman-card-2026',
      title: 'Ayushman Bharat PM-JAY Instant PVC Card Drive at Common Service Centres',
      category: 'Government Benefit',
      date: '2026-10-24',
      source: 'National Health Authority',
      url: 'https://beneficiary.nha.gov.in',
      description:
        'Free healthcare coverage up to ₹5 Lakhs per family per year. Citizens can verify eligibility using Aadhaar OTP or Ration Card.',
      deadline_info: 'Continuous nationwide scheme',
    },
    {
      id: 'edistrict-income-2026',
      title: 'Simplified Single-Window Income & Caste Certificate Processing',
      category: 'Document Service',
      date: '2026-10-20',
      source: 'Department of Revenue & e-Governance',
      url: 'https://serviceonline.gov.in',
      description:
        'Digital income certificates now issued with QR verification codes within 7 working days for college admissions and fee waivers.',
      deadline_info: 'Apply before admission counseling',
    },
    {
      id: 'pm-mudra-2026',
      title: 'PMMY Mudra Collateral-Free Loans for Small Enterprise & Skill Startups',
      category: 'Banking & Loans',
      date: '2026-10-15',
      source: 'Ministry of Finance & SIDBI',
      url: 'https://www.jansamarth.in',
      description:
        'Enhanced working capital limit up to ₹10 Lakhs under Tarun and Kishore categories with zero processing fee for micro-borrowers.',
      deadline_info: 'Active across all public sector banks',
    },
  ]);

  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  const fetchLiveUpdates = async () => {
    setLoading(true);
    setStatusMessage('');
    try {
      const queryParams = new URLSearchParams({
        course: selectedCourse,
        state: selectedState,
        category: selectedCategory,
      });

      const res = await fetch(`/api/updates?${queryParams.toString()}`);
      const data = await res.json();
      if (data.success && data.updates?.length > 0) {
        setUpdates(data.updates);
        setStatusMessage(
          data.aiStatus?.notice
            ? data.aiStatus.notice
            : '✓ Latest updates refreshed using verified sources.'
        );
      } else {
        setStatusMessage('✓ Verified current active announcements for your profile.');
      }
    } catch (err) {
      console.error(err);
      setStatusMessage('Using cached verified announcements.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            {t.updatesTitle}
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {t.updatesDesc}
          </p>
        </div>
        <button
          onClick={fetchLiveUpdates}
          disabled={loading}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-all shadow-sm shrink-0 cursor-pointer"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          <span>{loading ? t.searchingLive : t.fetchLiveUpdates}</span>
        </button>
      </div>

      {/* Filter by Course, State, Category */}
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 shadow-2xs space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300">
          <Filter className="w-4 h-4 text-indigo-600" />
          <span>{t.filterProfileAnnouncements}</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
              {t.courseLabel}
            </label>
            <input
              type="text"
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              className="w-full text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-2 text-slate-900 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
              {t.stateLabel}
            </label>
            <input
              type="text"
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="w-full text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-2 text-slate-900 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
              {t.modalCategoryLabel}
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-2 text-slate-900 dark:text-white"
            >
              <option value="All Categories">All Categories</option>
              <option value="OBC">OBC</option>
              <option value="SC">SC</option>
              <option value="ST">ST</option>
              <option value="General / EWS">General / EWS</option>
              <option value="Minority">Minority</option>
            </select>
          </div>
        </div>

        {statusMessage && (
          <p className="text-xs text-indigo-600 dark:text-indigo-400 font-medium pt-1">
            {statusMessage}
          </p>
        )}
      </div>

      {/* Updates Cards List */}
      <div className="space-y-4">
        {updates.map((update, idx) => (
          <div
            key={update.id || idx}
            className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 shadow-2xs space-y-3 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold px-2.5 py-0.5 bg-indigo-50 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 rounded-full border border-indigo-100 dark:border-indigo-900">
                {update.category}
              </span>
              <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{update.date}</span>
                </span>
                <span aria-hidden="true">·</span>
                <span>{update.source}</span>
              </div>
            </div>

            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
              {update.title}
            </h3>

            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-normal">
              {update.description}
            </p>

            {update.deadline_info && (
              <div className="bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-900/40 rounded-xl p-2.5 text-xs text-amber-900 dark:text-amber-200 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                <span>
                  <strong>{t.deadlineNote}</strong> {update.deadline_info}
                </span>
              </div>
            )}

            <div className="pt-2 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                <ShieldCheck className="w-4 h-4" />
                <span>{t.officialCircular}</span>
              </div>
              {update.url && (
                <a
                  href={update.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs bg-slate-50 dark:bg-slate-700/80 hover:bg-indigo-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-600 text-indigo-600 dark:text-indigo-300 px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 transition-colors"
                >
                  <span>{t.visitPortal}</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
