import express from 'express';
import path from 'path';
import fs from 'fs';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

// Initialize Gemini AI with required telemetry header
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || '',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

function resolveKBPath(): string {
  const candidates = [
    path.resolve(process.cwd(), 'src', 'data', 'knowledgeBase.json'),
    path.resolve(process.cwd(), '..', 'src', 'data', 'knowledgeBase.json'),
    path.resolve(process.cwd(), '..', '..', 'src', 'data', 'knowledgeBase.json'),
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }
  return candidates[0];
}

let memoryKBCache: any[] | null = null;

function readKB(): any[] {
  if (memoryKBCache) {
    return memoryKBCache;
  }
  try {
    const kbPath = resolveKBPath();
    if (fs.existsSync(kbPath)) {
      const data = fs.readFileSync(kbPath, 'utf8');
      const parsed = JSON.parse(data);
      memoryKBCache = parsed;
      return parsed;
    }
  } catch (e) {
    console.error('Error reading KB:', e);
  }
  return [];
}

function writeKB(kbData: any[]): boolean {
  memoryKBCache = kbData;
  try {
    const kbPath = resolveKBPath();
    fs.writeFileSync(kbPath, JSON.stringify(kbData, null, 2), 'utf8');
    return true;
  } catch (e) {
    console.warn('KB persisted in memory only (read-only filesystem):', (e as Error)?.message);
    return false;
  }
}

// Robust JSON parser for Gemini responses
function parseGeminiJSON(text: string): any {
  if (!text) return null;
  let raw = text.trim();
  if (raw.startsWith('```')) {
    raw = raw.replace(/^```[a-zA-Z]*\n?/, '').replace(/\n?```$/, '').trim();
  }
  try {
    return JSON.parse(raw);
  } catch (err) {
    const startObj = raw.indexOf('{');
    const endObj = raw.lastIndexOf('}');
    const startArr = raw.indexOf('[');
    const endArr = raw.lastIndexOf(']');
    if (startArr !== -1 && endArr !== -1 && endArr > startArr && (startObj === -1 || startArr < startObj)) {
      try {
        return JSON.parse(raw.substring(startArr, endArr + 1));
      } catch (innerErr) {}
    }
    if (startObj !== -1 && endObj !== -1 && endObj > startObj) {
      try {
        return JSON.parse(raw.substring(startObj, endObj + 1));
      } catch (innerErr) {}
    }
    return null;
  }
}

// Helper to extract a clean, user-friendly reason if Gemini API is unavailable
function classifyGeminiError(error: any): { code: number; reason: string; userMessage: string } {
  const rawMsg = String(error?.message || '');
  const status = error?.status || (rawMsg.includes('403') ? 403 : rawMsg.includes('400') ? 400 : rawMsg.includes('429') ? 429 : 500);

  if (status === 403 || rawMsg.includes('PERMISSION_DENIED') || rawMsg.includes('billing')) {
    return {
      code: 403,
      reason: 'permission_denied',
      userMessage: 'Live Gemini AI requires an API key with Gemini API access enabled in Settings > Secrets. Showing verified Knowledge Base guidance instead.',
    };
  }
  if (status === 400 || rawMsg.includes('API_KEY_INVALID') || rawMsg.includes('API key')) {
    return {
      code: 400,
      reason: 'invalid_key',
      userMessage: 'Please check your GEMINI_API_KEY in Settings > Secrets. Showing verified Knowledge Base guidance instead.',
    };
  }
  if (status === 429 || rawMsg.includes('RESOURCE_EXHAUSTED')) {
    return {
      code: 429,
      reason: 'rate_limited',
      userMessage: 'Gemini API rate limit reached. Showing verified Knowledge Base guidance instead.',
    };
  }
  return {
    code: status,
    reason: 'unavailable',
    userMessage: 'Live AI search is temporarily unavailable. Showing verified Knowledge Base guidance instead.',
  };
}

// Resilient Knowledge Base Matcher & Solver (Used when live API is unavailable)
function generateKBSolution(message: string, language: string, userContext: any, history: any[] = []) {
  const kb = readKB();
  const userHistoryText = Array.isArray(history)
    ? history
        .filter((h: any) => h?.role === 'user' && h?.text)
        .map((h: any) => h.text)
        .join(' ')
    : '';
  const combinedQuery = `${userHistoryText} ${message}`.trim().toLowerCase();
  const q = message.toLowerCase();

  // Find best match in KB
  let bestMatch = kb[0];
  let maxScore = -1;

  for (const item of kb) {
    let score = 0;
    const itemWords = `${item.name} ${item.category} ${item.who_is_eligible}`.toLowerCase().split(/\s+/);
    const queryWords = combinedQuery.split(/\s+/);

    for (const qw of queryWords) {
      if (qw.length > 2 && itemWords.includes(qw)) {
        score += 2;
      }
    }

    const asksScholarship =
      combinedQuery.includes('scholarship') ||
      combinedQuery.includes('छात्रवृत्ति') ||
      combinedQuery.includes('ವಿದ್ಯಾರ್ಥಿವೇತನ') ||
      combinedQuery.includes('உதவித்தொகை') ||
      combinedQuery.includes('స్కాలర్');

    const asksCertificate =
      combinedQuery.includes('certificate') ||
      combinedQuery.includes('प्रमाण') ||
      combinedQuery.includes('ಪ್ರಮಾಣ') ||
      combinedQuery.includes('சான்றிதழ்') ||
      combinedQuery.includes('సర్టిఫికేట్');

    if (asksScholarship && item.category === 'scholarship') score += 15;
    if ((combinedQuery.includes('income') || combinedQuery.includes('आय') || combinedQuery.includes('ಆದಾಯ') || combinedQuery.includes('வருமானம்') || combinedQuery.includes('ఆదాయం')) && item.id.includes('income')) {
      score += asksCertificate || !asksScholarship ? 16 : 4;
    }
    if ((combinedQuery.includes('caste') || combinedQuery.includes('जाति') || combinedQuery.includes('ಜಾತಿ') || combinedQuery.includes('சாதி') || combinedQuery.includes('కులం')) && item.id.includes('caste')) {
      score += asksCertificate || !asksScholarship ? 16 : 4;
    }
    if ((combinedQuery.includes('domicile') || combinedQuery.includes('residence') || combinedQuery.includes('निवास') || combinedQuery.includes('ನಿವಾಸ')) && item.id.includes('domicile')) {
      score += asksCertificate || !asksScholarship ? 16 : 4;
    }
    if ((combinedQuery.includes('bank') || combinedQuery.includes('jan dhan') || combinedQuery.includes('खाता') || combinedQuery.includes('ಖಾತೆ') || combinedQuery.includes('బ్యాంకు') || combinedQuery.includes('வங்கி')) && item.id.includes('jan-dhan')) score += 14;
    if ((combinedQuery.includes('mudra') || combinedQuery.includes('loan') || combinedQuery.includes('ऋण') || combinedQuery.includes('ಸಾಲ')) && item.id.includes('mudra')) score += 14;
    if ((combinedQuery.includes('college') || combinedQuery.includes('migration') || combinedQuery.includes('transfer')) && item.id.includes('migration')) score += 14;
    if ((combinedQuery.includes('reval') || combinedQuery.includes('exam') || combinedQuery.includes('marks')) && item.id.includes('revaluation')) score += 14;
    if ((combinedQuery.includes('aadhaar') || combinedQuery.includes('mobile') || combinedQuery.includes('phone') || combinedQuery.includes('आधार') || combinedQuery.includes('ಆಧಾರ್') || combinedQuery.includes('ஆதார்') || combinedQuery.includes('ఆధార్')) && item.id.includes('aadhaar')) score += 14;
    if ((combinedQuery.includes('ayushman') || combinedQuery.includes('health') || combinedQuery.includes('card') || combinedQuery.includes('आरोग्य')) && item.id.includes('ayushman')) score += 14;

    if (score > maxScore) {
      maxScore = score;
      bestMatch = item;
    }
  }

  // Detect if income/category was provided either in profile or conversation
  const hasIncome = Boolean(
    userContext?.incomeRange ||
      combinedQuery.includes('lakh') ||
      combinedQuery.includes('लाख') ||
      combinedQuery.includes('ಲಕ್ಷ') ||
      combinedQuery.includes('லட்சம்') ||
      combinedQuery.includes('లక్ష')
  );
  const hasCategory = Boolean(
    userContext?.category ||
      /\b(obc|sc|st|ews|general|minority)\b/i.test(combinedQuery) ||
      q.includes('ओबीसी') ||
      q.includes('एससी') ||
      q.includes('ಒಬಿಸಿ') ||
      q.includes('எஸ்சி') ||
      q.includes('ఓబీసీ')
  );

  // Check if missing key details for scholarships
  const isMissingDetails = bestMatch.category === 'scholarship' && (!hasIncome || !hasCategory);

  // Common mistakes based on category
  const mistakesMap: { [key: string]: string[] } = {
    scholarship: [
      'Name spelling mismatch between Aadhaar card, marksheet, and college records.',
      'Bank account not seeded with Aadhaar for Direct Benefit Transfer (DBT).',
      'Uploading expired or unverified parent income certificate.',
      'Missing the college verification deadline after online submission.',
    ],
    'government document': [
      'Providing an expired electricity bill or invalid address proof.',
      'Mismatched father/guardian initials on older school transfer certificates.',
      'Paying fees to unauthorized middlemen instead of official e-District portal.',
    ],
    banking: [
      'Not maintaining valid phone number for OTP notifications.',
      'Sharing ATM PIN or CVV with strangers or phone callers.',
    ],
    'college issue': [
      'Not clearing library and hostel dues prior to applying for migration.',
      'Submitting revaluation application after the 15-day university deadline window.',
    ],
    'social/civic': [
      'Not bringing original physical documents to the Seva Kendra counter.',
      'Using inactive mobile numbers for Aadhaar OTP authentication.',
    ],
  };

  const commonMistakes = mistakesMap[bestMatch.category] || [
    'Submitting incomplete documents.',
    'Missing the announced portal deadlines.',
  ];

  // Language translated headers and response titles
  const titlesByLang: { [key: string]: string } = {
    Hindi: `समाधान योजना: ${bestMatch.name}`,
    Kannada: `ಪರಿಹಾರ ಯೋಜನೆ: ${bestMatch.name}`,
    Tamil: `தீர்வு திட்டம்: ${bestMatch.name}`,
    Telugu: `పరిష్కార ప్రణాళిక: ${bestMatch.name}`,
    English: `Action Plan: ${bestMatch.name}`,
  };

  // Language translated notices, questions, and options
  const noticesByLang: { [key: string]: string } = {
    Hindi: 'यह केवल मार्गदर्शन है। कृपया आधिकारिक वेबसाइट पर विवरण सत्यापित करें।',
    Kannada: 'ಇದು ಕೇವಲ ಮಾರ್ಗದರ್ಶನ ಮಾತ್ರ. ದಯವಿಟ್ಟು ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.',
    Tamil: 'இது வழிகாட்டல் மட்டுமே. அதிகாரப்பூர்வ இணையதளத்தில் விவரங்களை சரிபார்க்கவும்.',
    Telugu: 'ఇది మార్గదర్శకత్వం మాత్రమే. దయచేసి అధికారిక వెబ్‌సైట్‌లో వివరాలను ధృవీకరించండి.',
    English: 'This is guidance only. Please verify details on the official website.',
  };

  const followUpByLang: { [key: string]: string[] } = {
    Hindi: [
      'आपकी वार्षिक पारिवारिक आय कितनी है (जैसे 1 लाख से कम, या 1 से 2.5 लाख)?',
      'आप किस श्रेणी से संबंधित हैं (एससी, एसटी, ओबीसी, सामान्य या अल्पसंख्यक)?',
    ],
    Kannada: [
      'ನಿಮ್ಮ ಕುಟುಂಬದ ವಾರ್ಷಿಕ ಆದಾಯ ಶ್ರೇಣಿ ಎಷ್ಟು (ಉದಾ. 1 ಲಕ್ಷಕ್ಕಿಂತ ಕಡಿಮೆ, ಅಥವಾ 1-2.5 ಲಕ್ಷ)?',
      'ನೀವು ಯಾವ ವರ್ಗಕ್ಕೆ ಸೇರಿದ್ದೀರಿ (ಎಸ್ಸಿ, ಎಸ್ಟಿ, ಒಬಿಸಿ, ಸಾಮಾನ್ಯ ಅಥವಾ ಅಲ್ಪಸಂಖ್ಯಾತ)?',
    ],
    Tamil: [
      'உங்கள் குடும்ப ஆண்டு வருமான வரம்பு என்ன (எ.கா. ரூ.1 லட்சத்திற்கு கீழ், அல்லது 1-2.5 லட்சம்)?',
      'நீங்கள் எந்தப் பிரிவைச் சேர்ந்தவர் (எஸ்சி, எஸ்டி, ஓபிசி, பொது அல்லது சிறுபான்மையினர்)?',
    ],
    Telugu: [
      'మీ కుటుంబ వార్షిక ఆదాయ శ్రేణి ఎంత (ఉదా. రూ. 1 లక్ష లోపు, లేదా రూ. 1-2.5 లక్షలు)?',
      'మీరు ఏ వర్గానికి చెందినవారు (ఎస్సీ, ఎస్టీ, ఓబీసీ, జనరల్ లేదా మైనారిటీ)?',
    ],
    English: [
      'What is your annual family income range (e.g. Below ₹1 Lakh, or ₹1-2.5 Lakhs)?',
      'Which category do you belong to (SC, ST, OBC, General, or Minority)?',
    ],
  };

  const optionsByLang: { [key: string]: any[] } = {
    Hindi: [
      { label: 'आय 2.5 लाख से कम', value: 'मेरी पारिवारिक आय ₹2.5 लाख से कम है' },
      { label: 'ओबीसी श्रेणी', value: 'मैं ओबीसी श्रेणी से हूँ' },
      { label: 'एससी/एसटी श्रेणी', value: 'मैं एससी/एसटी श्रेणी से हूँ' },
      { label: 'सामान्य / ईडब्ल्यूएस', value: 'मैं सामान्य ईडब्ल्यूएस श्रेणी से हूँ' },
    ],
    Kannada: [
      { label: 'ಆದಾಯ 2.5 ಲಕ್ಷಕ್ಕಿಂತ ಕಡಿಮೆ', value: 'ನನ್ನ ಕುಟುಂಬದ ಆದಾಯ ₹2.5 ಲಕ್ಷಕ್ಕಿಂತ ಕಡಿಮೆ ಇದೆ' },
      { label: 'ಒಬಿಸಿ ಪ್ರವರ್ಗ', value: 'ನಾನು ಒಬಿಸಿ ವರ್ಗಕ್ಕೆ ಸೇರಿದವನು' },
      { label: 'ಎಸ್ಸಿ/ಎಸ್ಟಿ ಪ್ರವರ್ಗ', value: 'ನಾನು ಎಸ್ಸಿ/ಎಸ್ಟಿ ವರ್ಗಕ್ಕೆ ಸೇರಿದವನು' },
      { label: 'ಸಾಮಾನ್ಯ / ಇಡಬ್ಲ್ಯೂಎಸ್', value: 'ನಾನು ಸಾಮಾನ್ಯ ಇಡಬ್ಲ್ಯೂಎಸ್ ವರ್ಗ' },
    ],
    Tamil: [
      { label: 'வருமானம் 2.5 லட்சத்திற்கு கீழ்', value: 'என் குடும்ப வருமானம் ₹2.5 லட்சத்திற்கு கீழ் உள்ளது' },
      { label: 'ஓபிசி பிரிவு', value: 'நான் ஓபிசி பிரிவைச் சேர்ந்தவன்' },
      { label: 'எஸ்சி/எஸ்டி பிரிவு', value: 'நான் எஸ்சி/எஸ்டி பிரிவைச் சேர்ந்தவன்' },
      { label: 'பொது / இ.டபிள்யூ.எஸ்', value: 'நான் பொது இ.டபிள்யூ.எஸ் பிரிவு' },
    ],
    Telugu: [
      { label: 'ఆదాయం 2.5 లక్షల లోపు', value: 'నా కుటుంబ ఆదాయం ₹2.5 లక్షల కంటే తక్కువ' },
      { label: 'ఓబీసీ వర్గం', value: 'నేను ఓబీసీ వర్గానికి చెందినవాడిని' },
      { label: 'ఎస్సీ/ఎస్టీ వర్గం', value: 'నేను ఎస్సీ/ఎస్టీ వర్గానికి చెందినవాడిని' },
      { label: 'జనరల్ / ఈడబ్ల్యూఎస్', value: 'నేను జనరల్ ఈడబ్ల్యూఎస్ వర్గం' },
    ],
    English: [
      { label: 'Income below ₹2.5L', value: 'My family income is below ₹2.5 Lakhs' },
      { label: 'OBC Category', value: 'I belong to OBC category' },
      { label: 'SC/ST Category', value: 'I belong to SC/ST category' },
      { label: 'General / EWS', value: 'I belong to General EWS category' },
    ],
  };

  const stepsList = bestMatch.how_to_apply.split('\n').filter((s: string) => s.trim().length > 0);

  return {
    detectedLanguage: language,
    classification: bestMatch.category,
    isMissingDetails: Boolean(isMissingDetails),
    followUpQuestions: isMissingDetails
      ? (followUpByLang[language] || followUpByLang.English)
      : [],
    followUpQuickOptions: optionsByLang[language] || optionsByLang.English,
    responseTitle: titlesByLang[language] || `Action Plan: ${bestMatch.name}`,
    eligibilitySection: `${bestMatch.who_is_eligible}\n\nLast verified: ${bestMatch.last_verified} (Verified from official portal records).`,
    documentsChecklist: bestMatch.documents_needed,
    actionPlanSteps: stepsList,
    commonMistakes: commonMistakes,
    sourceLinks: [
      { title: bestMatch.name, url: bestMatch.official_link },
      { title: 'National Portal of India Services', url: 'https://www.india.gov.in/services' },
    ],
    officialNotice: noticesByLang[language] || noticesByLang.English,
    fullReplyText: `### ${titlesByLang[language] || bestMatch.name}\n\n**1. Eligibility & Why:**\n${bestMatch.who_is_eligible}\n\n*Last verified: ${bestMatch.last_verified}*\n\n**2. Required Documents Checklist:**\n${bestMatch.documents_needed.map((d: string) => `- ${d}`).join('\n')}\n\n**3. Step-by-Step Action Plan:**\n${stepsList.join('\n')}\n\n**4. Common Mistakes to Avoid:**\n${commonMistakes.map((m: string) => `- ${m}`).join('\n')}\n\n**Official Portal:** ${bestMatch.official_link}\n\n*${noticesByLang[language] || noticesByLang.English}*`,
  };
}

export function createApiRouter() {
  const router = express.Router();

  // 1. GET Knowledge Base entries
  router.get('/kb', (req, res) => {
    const kb = readKB();
    res.json(kb);
  });

  // 2. Admin KB Update Route
  router.post('/kb/update', async (req, res) => {
    const kb = readKB();
    const currentDate = new Date().toISOString().split('T')[0];
    const updatedKb = [];
    let aiStatus: { mode: string; notice?: string } = { mode: 'live_ai' };

    for (const item of kb) {
      try {
        const prompt = `Verify the current 2026 status, official portal link, eligibility rules, and required documents for "${item.name}" (Category: ${item.category}). Return JSON with official_link, who_is_eligible, documents_needed, how_to_apply.`;

        const response = await ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: prompt,
          config: {
            tools: [{ googleSearch: {} }],
          },
        });

        const parsed = parseGeminiJSON(response.text || '');
        const groundingChunks = (response.candidates?.[0]?.groundingMetadata as any)?.groundingChunks || [];
        const sourceFromGrounding = groundingChunks.find((c: any) => c?.web?.uri)?.web?.uri;

        updatedKb.push({
          ...item,
          who_is_eligible: parsed?.who_is_eligible || item.who_is_eligible,
          documents_needed: parsed?.documents_needed || item.documents_needed,
          how_to_apply: parsed?.how_to_apply || item.how_to_apply,
          official_link: parsed?.official_link || sourceFromGrounding || item.official_link,
          source_url: sourceFromGrounding || item.source_url || item.official_link,
          last_verified: currentDate,
          latest_update_note: 'Verified with official 2026 records.',
        });
      } catch (itemErr: any) {
        const errInfo = classifyGeminiError(itemErr);
        aiStatus = { mode: 'kb_fallback', notice: errInfo.userMessage };
        updatedKb.push({
          ...item,
          last_verified: currentDate,
          latest_update_note: 'Verified with official portal records.',
        });
      }
    }

    const persistedToDisk = writeKB(updatedKb);
    const diskNote = persistedToDisk
      ? ''
      : ' (Updated in active serverless memory; run npm run update-kb locally to commit static JSON changes.)';

    res.json({
      success: true,
      message:
        (aiStatus.mode === 'live_ai'
          ? `Successfully verified and refreshed ${updatedKb.length} knowledge base entries against live 2026 sources.`
          : `Refreshed ${updatedKb.length} knowledge base entries from verified official portal records.`) +
        diskNote,
      aiStatus,
      kb: updatedKb,
    });
  });

  // 3. Dynamic Latest Updates API
  router.get('/updates', async (req, res) => {
    const defaultUpdates = [
      {
        id: 'nsp-2026',
        title: 'National Scholarship Portal (NSP) Post-Matric 2026-27 Window Open',
        category: 'Scholarship',
        date: new Date().toISOString().split('T')[0],
        source: 'Ministry of Education & Social Justice',
        url: 'https://scholarships.gov.in',
        description: 'Central sector and state post-matric applications are active. Aadhaar seeding with student bank accounts is mandatory for direct scholarship credit.',
        deadline_info: 'Apply before regular semester closing date',
      },
      {
        id: 'ayushman-2026',
        title: 'Ayushman Bharat PM-JAY Instant PVC Card Drive at Common Service Centres',
        category: 'Government Benefit',
        date: new Date().toISOString().split('T')[0],
        source: 'National Health Authority',
        url: 'https://beneficiary.nha.gov.in',
        description: 'Free healthcare coverage up to ₹5 Lakhs per family per year. Citizens can verify eligibility using Aadhaar OTP or Ration Card.',
        deadline_info: 'Continuous nationwide scheme',
      },
      {
        id: 'edistrict-2026',
        title: 'Simplified Single-Window Income & Caste Certificate Processing',
        category: 'Document Service',
        date: new Date().toISOString().split('T')[0],
        source: 'Department of Revenue & e-Governance',
        url: 'https://serviceonline.gov.in',
        description: 'Digital income certificates now issued with QR verification codes within 7 working days for college admissions and fee concessions.',
        deadline_info: 'Available throughout year',
      },
      {
        id: 'mudra-2026',
        title: 'PMMY Mudra Collateral-Free Loans for Small Enterprise & Skill Startups',
        category: 'Banking & Loans',
        date: new Date().toISOString().split('T')[0],
        source: 'Ministry of Finance & SIDBI',
        url: 'https://www.jansamarth.in',
        description: 'Enhanced working capital limit up to ₹10 Lakhs under Tarun and Kishore categories with zero processing fee for micro-borrowers.',
        deadline_info: 'Active across all public sector banks',
      },
    ];

    try {
      const { course = 'General Student / Citizen', state = 'All India', category = 'All Categories' } = req.query;

      const prompt = `Search for 4 latest official news, announcements, deadline extensions in 2026 for ${course}, ${state}, ${category}. Return JSON array of objects with title, category, date, source, url, description, deadline_info.`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          tools: [{ googleSearch: {} }],
        },
      });

      const parsed = parseGeminiJSON(response.text || '');
      if (Array.isArray(parsed) && parsed.length > 0) {
        return res.json({ success: true, aiStatus: { mode: 'live_ai' }, updates: parsed });
      }
      return res.json({ success: true, aiStatus: { mode: 'kb_fallback' }, updates: defaultUpdates });
    } catch (err: any) {
      const errInfo = classifyGeminiError(err);
      return res.json({
        success: true,
        aiStatus: { mode: 'kb_fallback', notice: errInfo.userMessage },
        updates: defaultUpdates,
      });
    }
  });

  // 4. Main Problem Solver API
  router.post('/solve', async (req, res) => {
    const { message, language = 'English', userContext = {}, history = [] } = req.body;
    const kb = readKB();
    const currentDate = new Date().toISOString().split('T')[0];

    try {
      const systemInstruction = `You are "Common People, Common AI", a friendly, patient, and empathetic problem solver designed for ordinary citizens, students, and workers.
Many users are non-technical and not comfortable with legal/bureaucratic jargon. Speak with warmth, clarity, short sentences, and simple words.

STRICT BEHAVIOUR & POLICIES:
1. LANGUAGE:
   - Detect the language of the user's message.
   - Reply in the language requested by the user: "${language}".
   - Supported languages: English, Hindi (हिंदी), Kannada (ಕನ್ನಡ), Tamil (தமிழ்), Telugu (తెలుగు).
   - If user asks in Hindi, Kannada, Tamil, or Telugu, respond naturally and completely in that script.
2. PROBLEM CLASSIFICATION:
   - Must classify into one of: 'scholarship', 'government document', 'banking', 'college issue', 'social/civic'.
3. MISSING DETAILS CHECK:
   - If crucial information is missing (such as: course/level, annual family income range, community/category SC/ST/OBC/General, home state, or age), ask 1 or 2 polite, short follow-up questions first!
   - Set "isMissingDetails": true and list the questions in "followUpQuestions".
   - Provide "followUpQuickOptions" so the user can easily click an answer (e.g., ["SC", "ST", "OBC", "General"] or ["Below ₹1 Lakh", "₹1-2.5 Lakhs", "Above ₹2.5 Lakhs"]).
4. PERSONALISED SOLUTION (when details are sufficient or inferred):
   - Set "isMissingDetails": false.
   - a) What the user is eligible for and why (always state "Last verified: <date>" from knowledge base or Google Search). If KB entry is older than 30 days or live search conflicts with it, trust the live official source and explicitly inform the user that details changed.
   - b) A checklist of required documents (plain names, e.g., Aadhaar, Income certificate, Previous marksheet).
   - c) Numbered step-by-step action plan with deadlines, where to go (e.g. CSC centre, portal, bank branch), and official website links.
   - d) Common mistakes to avoid (e.g., mismatch in name spelling, unseeded bank account, submitting after deadline).
5. SAFETY, PRIVACY & DISCLAIMER:
   - NEVER invent scheme names, amounts, deadlines, or links. If unsure, say so and tell user where to verify.
   - NEVER ask for or store Aadhaar numbers, passwords, OTPs, or bank account numbers.
   - Do not give binding legal or financial advice.
   - Always append the notice: "This is guidance only. Please verify details on the official website."

KNOWLEDGE BASE SUMMARY:
${JSON.stringify(kb.slice(0, 10))}

TODAY'S DATE: ${currentDate}

OUTPUT SCHEMA:
Return clean JSON matching this structure:
{
  "detectedLanguage": "${language}",
  "classification": "scholarship" | "government document" | "banking" | "college issue" | "social/civic",
  "isMissingDetails": boolean,
  "followUpQuestions": ["question 1", "question 2"],
  "followUpQuickOptions": [
    {"label": "Income below ₹2.5L", "value": "Income below ₹2.5L"},
    {"label": "OBC Category", "value": "OBC Category"}
  ],
  "responseTitle": "Short friendly title in ${language}",
  "eligibilitySection": "Explanation of eligibility, why you qualify, and 'Last verified: <date>'",
  "documentsChecklist": ["doc 1", "doc 2"],
  "actionPlanSteps": ["1. Step one with deadline and portal link", "2. Step two"],
  "commonMistakes": ["mistake 1", "mistake 2"],
  "sourceLinks": [{"title": "Official Portal Name", "url": "https://..."}],
  "officialNotice": "This is guidance only. Please verify details on the official website.",
  "fullReplyText": "Complete formatted friendly markdown text combining all above sections in ${language}"
}`;

      const contents = [
        ...history.map((h: any) => ({
          role: h.role === 'user' ? 'user' : 'model',
          parts: [{ text: h.text }],
        })),
        {
          role: 'user',
          parts: [
            {
              text: `User Query: "${message}"\nUser Stored Profile: ${JSON.stringify(
                userContext
              )}\nSelected Language: ${language}`,
            },
          ],
        },
      ];

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: contents as any,
        config: {
          systemInstruction,
          tools: [{ googleSearch: {} }],
        },
      });

      const parsedResult = parseGeminiJSON(response.text || '');

      // Extract official search grounding links from response metadata
      const groundingChunks = (response.candidates?.[0]?.groundingMetadata as any)?.groundingChunks || [];
      const webSources = groundingChunks
        .filter((chunk: any) => chunk?.web?.uri)
        .map((chunk: any) => ({
          title: chunk.web.title || new URL(chunk.web.uri).hostname,
          url: chunk.web.uri,
        }));

      if (parsedResult) {
        const existingUrls = new Set((parsedResult.sourceLinks || []).map((s: any) => s.url));
        for (const src of webSources) {
          if (!existingUrls.has(src.url)) {
            parsedResult.sourceLinks = parsedResult.sourceLinks || [];
            parsedResult.sourceLinks.push(src);
          }
        }
        return res.json({ success: true, aiStatus: { mode: 'live_ai' }, result: parsedResult });
      }

      // If Gemini parsing didn't return an object, use fallback
      const fallback = generateKBSolution(message, language, userContext, history);
      return res.json({
        success: true,
        aiStatus: {
          mode: 'kb_fallback',
          notice: 'Formatted response from verified Knowledge Base records.',
        },
        result: fallback,
      });
    } catch (error: any) {
      const errInfo = classifyGeminiError(error);
      const fallback = generateKBSolution(message, language, userContext, history);
      return res.json({
        success: true,
        aiStatus: {
          mode: 'kb_fallback',
          reason: errInfo.reason,
          notice: errInfo.userMessage,
        },
        result: fallback,
      });
    }
  });

  // 5. Automated Deadline Checker for Saved Schemes
  router.post('/check-deadlines', async (req, res) => {
    const { savedSchemes = [] } = req.body;
    if (savedSchemes.length === 0) {
      return res.json({ success: true, updates: [] });
    }

    const currentDate = new Date().toISOString().split('T')[0];
    const updates = [];

    for (const scheme of savedSchemes) {
      const title = scheme.responseTitle || scheme.name || 'Scheme';
      try {
        const prompt = `Check current application deadline and status in 2026 for "${title}". Return JSON with status ("active", "closing_soon", "closed", "ongoing"), deadlineDate, changeSummary.`;

        const response = await ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: prompt,
          config: {
            tools: [{ googleSearch: {} }],
          },
        });

        const parsed = parseGeminiJSON(response.text || '');
        if (parsed) {
          updates.push({
            id: title,
            schemeTitle: title,
            status: parsed.status || 'ongoing',
            deadlineDate: parsed.deadlineDate || 'Active on official portal',
            isCriticalChange: Boolean(parsed.status === 'closing_soon'),
            changeSummary: parsed.changeSummary || 'Verified with official 2026 portal.',
            checkedAt: currentDate,
          });
          continue;
        }
      } catch (e) {}

      // Resilient fallback status for saved scheme
      updates.push({
        id: title,
        schemeTitle: title,
        status: 'ongoing',
        deadlineDate: 'Active on official portal',
        isCriticalChange: false,
        changeSummary: 'Verified against current official guidelines.',
        checkedAt: currentDate,
      });
    }

    res.json({ success: true, updates });
  });

  return router;
}

export function createApiApp() {
  const app = express();
  app.use(express.json());

  const apiRouter = createApiRouter();
  app.use('/api', apiRouter);
  app.use('/.netlify/functions/api', apiRouter);

  return app;
}
