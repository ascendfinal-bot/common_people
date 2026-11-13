import React, { useState, useEffect } from 'react';
import {
  Send,
  Sparkles,
  Copy,
  Download,
  BookmarkPlus,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  HelpCircle,
  UserCheck,
  RotateCcw,
  Languages,
  Check,
  Calendar,
  ShieldCheck,
  ArrowRight,
  Info,
} from 'lucide-react';
import { translations, SupportedLanguage } from '../data/translations';

interface ChatSolverProps {
  language: SupportedLanguage;
  setLanguage: (lang: SupportedLanguage) => void;
  onSavePlan: (plan: any) => void;
  onNotify?: (msg: string, type?: 'success' | 'info' | 'error') => void;
}

interface Message {
  role: 'user' | 'assistant';
  text: string;
  structuredResult?: any;
  aiStatus?: { mode: string; reason?: string; notice?: string };
}

export const ChatSolver: React.FC<ChatSolverProps> = ({ language, setLanguage, onSavePlan, onNotify }) => {
  const t = translations[language] || translations.English;
  const [showNewProblemModal, setShowNewProblemModal] = useState(false);

  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      text: t.welcomeGreeting,
      structuredResult: null,
    },
  ]);

  // Update initial greeting when user switches language if no user messages yet
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].role === 'assistant' && !prev[0].structuredResult) {
        return [
          {
            role: 'assistant',
            text: t.welcomeGreeting,
            structuredResult: null,
          },
        ];
      }
      return prev;
    });
  }, [language, t.welcomeGreeting]);

  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<number | null>(null);

  // Language Modal state
  const [showLanguageModal, setShowLanguageModal] = useState(false);

  // User Profile Context state
  const [showContextModal, setShowContextModal] = useState(false);
  const [userContext, setUserContext] = useState({
    course: 'Undergraduate Student',
    incomeRange: 'Below ₹2.5 Lakhs',
    category: 'OBC',
    state: 'Karnataka',
    age: '21',
  });

  // Track checked document items in checklist for interactive user convenience
  const [checkedDocs, setCheckedDocs] = useState<{ [key: string]: boolean }>({});

  const languagesList: { code: SupportedLanguage; label: string; native: string }[] = [
    { code: 'English', label: 'English', native: 'English' },
    { code: 'Hindi', label: 'Hindi', native: 'हिंदी' },
    { code: 'Kannada', label: 'Kannada', native: 'ಕನ್ನಡ' },
    { code: 'Tamil', label: 'Tamil', native: 'தமிழ்' },
    { code: 'Telugu', label: 'Telugu', native: 'తెలుగు' },
  ];

  const quickPrompts = [
    { label: t.promptScholarshipLabel, query: t.promptScholarshipQuery },
    { label: t.promptIncomeCertLabel, query: t.promptIncomeCertQuery },
    { label: t.promptCasteCertLabel, query: t.promptCasteCertQuery },
    { label: t.promptBankLabel, query: t.promptBankQuery },
    { label: t.promptMigrationLabel, query: t.promptMigrationQuery },
    { label: t.promptAadhaarLabel, query: t.promptAadhaarQuery },
  ];

  const handleSend = async (textToSend?: string) => {
    const text = textToSend || inputMessage;
    if (!text.trim()) return;

    const userMsg: Message = { role: 'user', text };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    if (!textToSend) setInputMessage('');
    setLoading(true);

    try {
      const historyPayload = newMessages.slice(0, -1).map((m) => ({
        role: m.role,
        text: m.text,
      }));

      const res = await fetch('/api/solve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          language,
          userContext,
          history: historyPayload,
        }),
      });

      const data = await res.json();
      if (data.success && data.result) {
        const resObj = data.result;

        // Auto-sync language if detected from user's message
        if (
          resObj.detectedLanguage &&
          resObj.detectedLanguage !== language &&
          ['English', 'Hindi', 'Kannada', 'Tamil', 'Telugu'].includes(resObj.detectedLanguage)
        ) {
          setLanguage(resObj.detectedLanguage as SupportedLanguage);
        }

        setMessages([
          ...newMessages,
          {
            role: 'assistant',
            text: resObj.fullReplyText || resObj.eligibilitySection || 'Here is your guidance plan.',
            structuredResult: resObj,
            aiStatus: data.aiStatus,
          },
        ]);
      } else {
        setMessages([
          ...newMessages,
          {
            role: 'assistant',
            text: 'I could not process the request right now. Please try again.',
            structuredResult: null,
          },
        ]);
      }
    } catch (err) {
      console.error(err);
      setMessages([
        ...newMessages,
        {
          role: 'assistant',
          text: 'Network connection error. Please try again.',
          structuredResult: null,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // 1. Copy Plan button
  const handleCopyPlan = (result: any, index: number) => {
    const planText = `COMMON PEOPLE, COMMON AI - PERSONALIZED ACTION PLAN
=============================================================
Title: ${result.responseTitle || 'Problem Solver Plan'}
Classification: ${result.classification || 'General'}
Date: ${new Date().toLocaleDateString()}

1. ELIGIBILITY:
${result.eligibilitySection || 'N/A'}

2. REQUIRED DOCUMENTS CHECKLIST:
${(result.documentsChecklist || []).map((doc: string) => `[ ] ${doc}`).join('\n')}

3. STEP-BY-STEP ACTION PLAN:
${(result.actionPlanSteps || []).map((step: string, i: number) => `${i + 1}. ${step}`).join('\n')}

4. COMMON MISTAKES TO AVOID:
${(result.commonMistakes || []).map((m: string) => `• ${m}`).join('\n')}

OFFICIAL LINKS:
${(result.sourceLinks || []).map((l: any) => `${l.title}: ${l.url}`).join('\n')}

NOTICE: ${t.disclaimerNotice}
`;
    navigator.clipboard.writeText(planText);
    setCopiedId(index);
    if (onNotify) {
      onNotify(t.copied, 'success');
    }
    setTimeout(() => setCopiedId(null), 2500);
  };

  // 2. Download plan as text button
  const handleDownloadPlanAsText = (result: any) => {
    const planText = `COMMON PEOPLE, COMMON AI - PERSONALIZED ACTION PLAN
=============================================================
Title: ${result.responseTitle || 'Problem Solver Plan'}
Category: ${result.classification || 'General Guidance'}
Language: ${language}
Generated: ${new Date().toLocaleString()}

1. WHAT YOU ARE ELIGIBLE FOR & WHY:
-------------------------------------------------------------
${result.eligibilitySection || ''}

2. CHECKLIST OF REQUIRED DOCUMENTS:
-------------------------------------------------------------
${(result.documentsChecklist || []).map((doc: string, i: number) => `[ ] Document ${i + 1}: ${doc}`).join('\n')}

3. NUMBERED STEP-BY-STEP ACTION PLAN:
-------------------------------------------------------------
${(result.actionPlanSteps || []).map((step: string, i: number) => `${i + 1}. ${step}`).join('\n\n')}

4. COMMON MISTAKES TO AVOID:
-------------------------------------------------------------
${(result.commonMistakes || []).map((m: string) => `(!) ${m}`).join('\n')}

5. OFFICIAL VERIFIED SOURCES:
-------------------------------------------------------------
${(result.sourceLinks || []).map((l: any) => `- ${l.title}: ${l.url}`).join('\n')}

DISCLAIMER:
${t.disclaimerNotice}
`;
    const blob = new Blob([planText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Problem_Plan_${(result.responseTitle || 'Guidance').replace(/\s+/g, '_')}.txt`;
    link.click();
    URL.revokeObjectURL(url);
    if (onNotify) {
      onNotify('Plan downloaded as text file.', 'success');
    }
  };

  // 3. New Problem button - triggers non-blocking in-app modal
  const handleConfirmNewProblem = () => {
    setMessages([
      {
        role: 'assistant',
        text: t.welcomeGreeting,
        structuredResult: null,
      },
    ]);
    setInputMessage('');
    setCheckedDocs({});
    setShowNewProblemModal(false);
    if (onNotify) {
      onNotify('New problem session started.', 'info');
    }
  };

  const toggleDocCheck = (key: string) => {
    setCheckedDocs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 flex flex-col h-[calc(100vh-4.5rem)]">
      {/* Profile Context Banner */}
      <div className="bg-indigo-50/70 dark:bg-slate-800/80 border border-indigo-100 dark:border-slate-700/80 rounded-xl px-4 py-2.5 mb-3 flex flex-wrap items-center justify-between gap-3 shadow-2xs">
        <div className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
          <UserCheck className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
          <span>
            {t.profileLabel}:{' '}
            <strong className="text-slate-900 dark:text-white font-semibold">{userContext.course}</strong> ·{' '}
            {t.incomeLabel}:{' '}
            <strong className="text-slate-900 dark:text-white font-semibold">{userContext.incomeRange}</strong> ·{' '}
            {t.stateLabel}:{' '}
            <strong className="text-slate-900 dark:text-white font-semibold">{userContext.state}</strong>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowContextModal(true)}
            className="text-xs bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 hover:border-indigo-500 text-slate-800 dark:text-slate-200 font-medium px-2.5 py-1 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            {t.editProfile}
          </button>
          <button
            onClick={() => setShowNewProblemModal(true)}
            className="text-xs bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 font-medium px-2.5 py-1 rounded-lg transition-colors flex items-center gap-1 whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>{t.newProblem}</span>
          </button>
        </div>
      </div>

      {/* Quick Prompts Carousel */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-2 shrink-0 scrollbar-none">
        {quickPrompts.map((item, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(item.query)}
            className="text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-indigo-400 dark:hover:border-indigo-600 text-slate-700 dark:text-slate-300 px-3 py-1.5 rounded-lg whitespace-nowrap shadow-2xs transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <Sparkles className="w-3 h-3 text-indigo-500" />
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-1 scroll-smooth">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div
              className={`max-w-[94%] sm:max-w-[88%] rounded-2xl px-5 py-4 text-sm leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-indigo-600 text-white rounded-br-xs shadow-sm font-medium'
                  : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-slate-100 rounded-bl-xs shadow-2xs'
              }`}
            >
              {msg.role === 'user' ? (
                <p className="whitespace-pre-wrap">{msg.text}</p>
              ) : (
                <div>
                  {msg.structuredResult ? (
                    <div className="space-y-4">
                      {/* Title & Classification Bar */}
                      <div className="border-b border-slate-100 dark:border-slate-700/60 pb-3 flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h3 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white leading-snug">
                            {msg.structuredResult.responseTitle || 'Problem Solution Plan'}
                          </h3>
                          <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 flex items-center gap-2">
                            <span className="capitalize">{msg.structuredResult.classification || 'Guidance'}</span>
                            <span aria-hidden="true">·</span>
                            <span>{language}</span>
                          </div>
                        </div>
                        <span className="text-xs font-semibold px-2.5 py-1 bg-indigo-50 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 rounded-lg capitalize border border-indigo-100 dark:border-indigo-900">
                          {msg.structuredResult.classification}
                        </span>
                      </div>

                      {/* Missing Details / Follow-up Questions Notice */}
                      {msg.structuredResult.isMissingDetails &&
                        msg.structuredResult.followUpQuestions?.length > 0 && (
                          <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 rounded-xl p-3.5 text-xs text-amber-900 dark:text-amber-200 space-y-2">
                            <p className="font-semibold flex items-center gap-1.5 text-amber-800 dark:text-amber-300 text-sm">
                              <HelpCircle className="w-4 h-4 text-amber-600 shrink-0" />
                              <span>{t.missingDetailsNotice}</span>
                            </p>
                            <ul className="list-disc pl-5 space-y-1">
                              {msg.structuredResult.followUpQuestions.map((q: string, i: number) => (
                                <li key={i} className="leading-relaxed font-medium">
                                  {q}
                                </li>
                              ))}
                            </ul>

                            {/* Quick clickable options */}
                            {msg.structuredResult.followUpQuickOptions?.length > 0 && (
                              <div className="pt-2 flex flex-wrap gap-1.5">
                                {msg.structuredResult.followUpQuickOptions.map(
                                  (opt: any, optIdx: number) => (
                                    <button
                                      key={optIdx}
                                      onClick={() => handleSend(opt.value || opt.label)}
                                      className="bg-white dark:bg-slate-900 border border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200 hover:bg-amber-100 px-3 py-1.5 rounded-lg font-medium transition-colors flex items-center gap-1 cursor-pointer"
                                    >
                                      <span>{opt.label}</span>
                                      <ArrowRight className="w-3 h-3 opacity-70" />
                                    </button>
                                  )
                                )}
                              </div>
                            )}
                          </div>
                        )}

                      {/* 1. What You Are Eligible For & Why */}
                      <div>
                        <h4 className="font-bold text-xs uppercase tracking-wider text-indigo-700 dark:text-indigo-400 mb-1.5 flex items-center gap-1.5">
                          <ShieldCheck className="w-4 h-4" />
                          <span>{t.sectionEligibility}</span>
                        </h4>
                        <div className="text-sm text-slate-800 dark:text-slate-200 bg-slate-50/70 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 rounded-xl p-3.5 leading-relaxed">
                          {msg.structuredResult.eligibilitySection}
                        </div>
                      </div>

                      {/* 2. Checklist of Required Documents */}
                      {msg.structuredResult.documentsChecklist?.length > 0 && (
                        <div>
                          <div className="flex items-center justify-between mb-1.5">
                            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                              <span>{t.sectionDocuments}</span>
                            </h4>
                            <span className="text-xs text-slate-400">{t.clickToCheckOff}</span>
                          </div>
                          <div className="bg-slate-50/50 dark:bg-slate-900/30 border border-slate-100 dark:border-slate-800 rounded-xl p-3 space-y-2">
                            {msg.structuredResult.documentsChecklist.map((doc: string, i: number) => {
                              const docKey = `${index}-${i}`;
                              const isChecked = Boolean(checkedDocs[docKey]);
                              return (
                                <div
                                  key={i}
                                  onClick={() => toggleDocCheck(docKey)}
                                  className={`flex items-start gap-2.5 p-2 rounded-lg cursor-pointer transition-colors text-sm ${
                                    isChecked
                                      ? 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200 line-through opacity-80'
                                      : 'hover:bg-slate-100 dark:hover:bg-slate-800/60 text-slate-800 dark:text-slate-200'
                                  }`}
                                >
                                  <div
                                    className={`w-4 h-4 rounded mt-0.5 flex items-center justify-center border transition-colors ${
                                      isChecked
                                        ? 'bg-emerald-600 border-emerald-600 text-white'
                                        : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800'
                                    }`}
                                  >
                                    {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                                  </div>
                                  <span className="leading-snug">{doc}</span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* 3. Numbered Step-by-Step Action Plan */}
                      {msg.structuredResult.actionPlanSteps?.length > 0 && (
                        <div>
                          <h4 className="font-bold text-xs uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5 flex items-center gap-1.5">
                            <Calendar className="w-4 h-4 text-indigo-600" />
                            <span>{t.sectionActionPlan}</span>
                          </h4>
                          <div className="space-y-2">
                            {msg.structuredResult.actionPlanSteps.map((step: string, i: number) => (
                              <div
                                key={i}
                                className="flex items-start gap-3 bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/70 rounded-xl p-3 shadow-2xs"
                              >
                                <span className="w-6 h-6 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-bold text-xs flex items-center justify-center shrink-0">
                                  {i + 1}
                                </span>
                                <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed font-normal">
                                  {step}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* 4. Common Mistakes to Avoid */}
                      {msg.structuredResult.commonMistakes?.length > 0 && (
                        <div className="bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200/80 dark:border-rose-900/50 rounded-xl p-3.5 text-xs text-rose-900 dark:text-rose-200 space-y-1.5">
                          <p className="font-bold flex items-center gap-1.5 text-rose-800 dark:text-rose-300 text-sm">
                            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                            <span>{t.sectionMistakes}</span>
                          </p>
                          <ul className="list-disc pl-5 space-y-1 font-medium">
                            {msg.structuredResult.commonMistakes.map((m: string, i: number) => (
                              <li key={i} className="leading-relaxed">
                                {m}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Official Verified Sources */}
                      {msg.structuredResult.sourceLinks?.length > 0 && (
                        <div className="pt-2 border-t border-slate-100 dark:border-slate-700/60">
                          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                            {t.officialPortalsTitle}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {msg.structuredResult.sourceLinks.map((link: any, i: number) => {
                              const validUrl = link.url?.startsWith('http') ? link.url : `https://${link.url}`;
                              return (
                                <div
                                  key={i}
                                  className="flex items-center gap-1 bg-slate-50 dark:bg-slate-700/80 border border-slate-200 dark:border-slate-600 rounded-lg p-1 text-xs"
                                >
                                  <a
                                    href={validUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-indigo-600 dark:hover:text-indigo-300 px-2 py-0.5 text-indigo-700 dark:text-indigo-400 font-semibold flex items-center gap-1.5 transition-colors"
                                  >
                                    <span>{link.title || 'Official Portal'}</span>
                                    <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                                  </a>
                                  <button
                                    onClick={() => {
                                      navigator.clipboard.writeText(validUrl);
                                      if (onNotify) onNotify(`Official link copied: ${validUrl}`, 'success');
                                    }}
                                    className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded cursor-pointer"
                                    title="Copy official website link"
                                  >
                                    <Copy className="w-3 h-3" />
                                  </button>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* Mandatory Visible Notice */}
                      <div className="bg-amber-50/60 dark:bg-slate-900/60 border border-amber-200/60 dark:border-slate-800 rounded-xl p-2.5 text-xs text-slate-600 dark:text-slate-400 flex items-center gap-2">
                        <Info className="w-4 h-4 text-amber-600 shrink-0" />
                        <span className="font-medium">{t.disclaimerNotice}</span>
                      </div>

                      {msg.aiStatus?.notice && (msg.aiStatus.reason === 'permission_denied' || msg.aiStatus.reason === 'invalid_key') && (
                        <div className="bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-600 dark:text-slate-400 flex items-center gap-2">
                          <AlertCircle className="w-4 h-4 text-indigo-500 shrink-0" />
                          <span>{msg.aiStatus.notice}</span>
                        </div>
                      )}

                      {/* 6. Action Buttons Bar */}
                      <div className="pt-3 border-t border-slate-100 dark:border-slate-700/60 flex flex-wrap items-center gap-2">
                        {/* Copy plan */}
                        <button
                          onClick={() => handleCopyPlan(msg.structuredResult, index)}
                          className="text-xs bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 hover:border-slate-300 text-slate-800 dark:text-slate-200 px-3 py-1.5 rounded-lg font-medium flex items-center gap-1.5 transition-colors shadow-2xs cursor-pointer"
                        >
                          {copiedId === index ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-600" />
                              <span className="text-emerald-600">{t.copied}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5 text-slate-500" />
                              <span>{t.copyPlan}</span>
                            </>
                          )}
                        </button>

                        {/* Download plan as text */}
                        <button
                          onClick={() => handleDownloadPlanAsText(msg.structuredResult)}
                          className="text-xs bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 hover:border-slate-300 text-slate-800 dark:text-slate-200 px-3 py-1.5 rounded-lg font-medium flex items-center gap-1.5 transition-colors shadow-2xs cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5 text-slate-500" />
                          <span>{t.downloadPlan}</span>
                        </button>

                        {/* Change language */}
                        <button
                          onClick={() => setShowLanguageModal(true)}
                          className="text-xs bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 hover:border-slate-300 text-slate-800 dark:text-slate-200 px-3 py-1.5 rounded-lg font-medium flex items-center gap-1.5 transition-colors shadow-2xs cursor-pointer"
                        >
                          <Languages className="w-3.5 h-3.5 text-indigo-600" />
                          <span>
                            {t.changeLanguage} ({language})
                          </span>
                        </button>

                        {/* New problem */}
                        <button
                          onClick={() => setShowNewProblemModal(true)}
                          className="text-xs bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 hover:border-slate-300 text-slate-800 dark:text-slate-200 px-3 py-1.5 rounded-lg font-medium flex items-center gap-1.5 transition-colors shadow-2xs cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
                          <span>{t.newProblem}</span>
                        </button>

                        {/* Save plan & alert */}
                        <button
                          onClick={() => onSavePlan(msg.structuredResult)}
                          className="text-xs bg-indigo-50 dark:bg-indigo-950/80 hover:bg-indigo-100 dark:hover:bg-indigo-900 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 transition-colors ml-auto shadow-2xs cursor-pointer"
                        >
                          <BookmarkPlus className="w-3.5 h-3.5" />
                          <span>{t.savePlan}</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <p className="whitespace-pre-wrap leading-relaxed">{msg.text}</p>
                      {index === 0 && (
                        <div className="pt-2 border-t border-slate-100 dark:border-slate-700 flex flex-wrap items-center gap-2 text-xs">
                          <button
                            onClick={() => setShowLanguageModal(true)}
                            className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 text-slate-800 dark:text-slate-200 px-3 py-1.5 rounded-lg font-medium flex items-center gap-1 transition-colors cursor-pointer"
                          >
                            <Languages className="w-3.5 h-3.5 text-indigo-600" />
                            <span>
                              {t.changeLanguage}: {language}
                            </span>
                          </button>
                          <button
                            onClick={() => setShowContextModal(true)}
                            className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 text-slate-800 dark:text-slate-200 px-3 py-1.5 rounded-lg font-medium flex items-center gap-1 transition-colors cursor-pointer"
                          >
                            <UserCheck className="w-3.5 h-3.5 text-indigo-600" />
                            <span>{t.editProfile}</span>
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-2.5 text-slate-600 dark:text-slate-300 text-sm py-3 px-2 bg-indigo-50/50 dark:bg-slate-800/40 rounded-xl">
            <Sparkles className="w-4 h-4 text-indigo-600 animate-spin" />
            <span>{t.loadingMessage}</span>
          </div>
        )}
      </div>

      {/* Input Form Bar */}
      <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-800">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder={t.inputPlaceholder}
            className="flex-1 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-2xs"
          />
          <button
            type="submit"
            disabled={loading || !inputMessage.trim()}
            className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white px-5 py-3 rounded-xl font-semibold flex items-center gap-2 shadow-sm transition-all shrink-0 cursor-pointer disabled:cursor-not-allowed"
          >
            <span>{t.sendButton}</span>
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>

      {/* Change Language Modal */}
      {showLanguageModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-2xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-sm w-full p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Languages className="w-5 h-5 text-indigo-600" />
                <span>{t.changeLanguage}</span>
              </h3>
              <button
                onClick={() => setShowLanguageModal(false)}
                className="text-slate-400 hover:text-slate-600 text-sm font-semibold cursor-pointer"
              >
                ✕
              </button>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Select your preferred language. The entire application and AI responses will update:
            </p>

            <div className="space-y-2">
              {languagesList.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    setLanguage(lang.code);
                    setShowLanguageModal(false);
                  }}
                  className={`w-full flex items-center justify-between p-3 rounded-xl border text-sm font-medium transition-colors cursor-pointer ${
                    language === lang.code
                      ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300'
                      : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{lang.native}</span>
                    <span className="text-xs text-slate-400">({lang.label})</span>
                  </div>
                  {language === lang.code && <Check className="w-4 h-4 text-indigo-600" />}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Profile Context Modal */}
      {showContextModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-2xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-indigo-600" />
                <span>{t.modalProfileTitle}</span>
              </h3>
              <button
                onClick={() => setShowContextModal(false)}
                className="text-slate-400 hover:text-slate-600 text-sm font-semibold cursor-pointer"
              >
                ✕
              </button>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t.modalProfileDesc}
            </p>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t.modalCourseLabel}
                </label>
                <input
                  type="text"
                  value={userContext.course}
                  onChange={(e) => setUserContext({ ...userContext, course: e.target.value })}
                  className="w-full text-xs bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t.modalIncomeLabel}
                </label>
                <select
                  value={userContext.incomeRange}
                  onChange={(e) => setUserContext({ ...userContext, incomeRange: e.target.value })}
                  className="w-full text-xs bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 text-slate-900 dark:text-white"
                >
                  <option value="Below ₹1 Lakh">Below ₹1 Lakh (BPL / EWS)</option>
                  <option value="Below ₹2.5 Lakhs">₹1 Lakh to ₹2.5 Lakhs</option>
                  <option value="₹2.5 Lakhs to ₹5 Lakhs">₹2.5 Lakhs to ₹5 Lakhs</option>
                  <option value="₹5 Lakhs to ₹8 Lakhs">₹5 Lakhs to ₹8 Lakhs</option>
                  <option value="Above ₹8 Lakhs">Above ₹8 Lakhs</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t.modalCategoryLabel}
                </label>
                <select
                  value={userContext.category}
                  onChange={(e) => setUserContext({ ...userContext, category: e.target.value })}
                  className="w-full text-xs bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 text-slate-900 dark:text-white"
                >
                  <option value="OBC">OBC (Other Backward Classes)</option>
                  <option value="SC">SC (Scheduled Caste)</option>
                  <option value="ST">ST (Scheduled Tribe)</option>
                  <option value="General / EWS">General / Economically Weaker Section</option>
                  <option value="Minority">Minority (Muslim, Christian, Sikh, Buddhist, Jain, Parsi)</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {t.modalStateLabel}
                  </label>
                  <input
                    type="text"
                    value={userContext.state}
                    onChange={(e) => setUserContext({ ...userContext, state: e.target.value })}
                    className="w-full text-xs bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {t.modalAgeLabel}
                  </label>
                  <input
                    type="number"
                    value={userContext.age}
                    onChange={(e) => setUserContext({ ...userContext, age: e.target.value })}
                    className="w-full text-xs bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 text-slate-900 dark:text-white"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
              <button
                onClick={() => setShowContextModal(false)}
                className="px-4 py-2 text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition-colors cursor-pointer"
              >
                {t.modalSaveButton}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New Problem Confirmation Modal */}
      {showNewProblemModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-2xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-sm w-full p-6 shadow-xl space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {t.newProblem}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {t.newProblemConfirm}
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowNewProblemModal(false)}
                className="px-3 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg cursor-pointer transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmNewProblem}
                className="px-4 py-1.5 text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg cursor-pointer transition-colors"
              >
                {t.newProblem}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
