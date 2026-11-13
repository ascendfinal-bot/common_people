export type SupportedLanguage = 'English' | 'Hindi' | 'Kannada' | 'Tamil' | 'Telugu';

export interface TranslationStrings {
  brandTitle: string;
  brandSubtitle: string;
  tabSolver: string;
  tabKB: string;
  tabUpdates: string;
  tabSaved: string;
  tabAdmin: string;
  disclaimerNotice: string;

  // Profile Context
  profileLabel: string;
  courseLabel: string;
  incomeLabel: string;
  stateLabel: string;
  editProfile: string;
  newProblem: string;
  newProblemConfirm: string;

  // Quick Prompts
  promptScholarshipLabel: string;
  promptScholarshipQuery: string;
  promptIncomeCertLabel: string;
  promptIncomeCertQuery: string;
  promptCasteCertLabel: string;
  promptCasteCertQuery: string;
  promptBankLabel: string;
  promptBankQuery: string;
  promptMigrationLabel: string;
  promptMigrationQuery: string;
  promptAadhaarLabel: string;
  promptAadhaarQuery: string;

  // Chat
  welcomeGreeting: string;
  inputPlaceholder: string;
  sendButton: string;
  loadingMessage: string;

  // Solution Card Headers
  sectionEligibility: string;
  sectionDocuments: string;
  clickToCheckOff: string;
  sectionActionPlan: string;
  sectionMistakes: string;
  officialPortalsTitle: string;
  missingDetailsNotice: string;

  // Card Buttons
  copyPlan: string;
  copied: string;
  downloadPlan: string;
  changeLanguage: string;
  savePlan: string;
  savedAlertSuccess: string;
  alreadySaved: string;

  // Profile Modal
  modalProfileTitle: string;
  modalProfileDesc: string;
  modalCourseLabel: string;
  modalIncomeLabel: string;
  modalCategoryLabel: string;
  modalStateLabel: string;
  modalAgeLabel: string;
  modalSaveButton: string;

  // KB Explorer
  kbTitle: string;
  kbDesc: string;
  kbSearchPlaceholder: string;
  kbCatAll: string;
  kbCatScholarships: string;
  kbCatDocs: string;
  kbCatBanking: string;
  kbCatCollege: string;
  kbCatSocial: string;
  whoIsEligible: string;
  requiredDocuments: string;
  lastVerified: string;
  officialVerifiedSource: string;
  visitPortal: string;
  noMatchingSchemes: string;

  // Latest Updates
  updatesTitle: string;
  updatesDesc: string;
  filterProfileAnnouncements: string;
  fetchLiveUpdates: string;
  searchingLive: string;
  deadlineNote: string;
  officialCircular: string;

  // Saved Plans
  savedTitle: string;
  savedDesc: string;
  checkDeadlines: string;
  checkingLive: string;
  alertsLabel: string;
  criticalDeadlineAlert: string;
  noSavedPlansTitle: string;
  noSavedPlansDesc: string;
  deadlineStatus: string;
  removePlanTooltip: string;
  automatedUpdatesActive: string;
}

export const translations: Record<SupportedLanguage, TranslationStrings> = {
  English: {
    brandTitle: 'Common People, Common AI',
    brandSubtitle: 'Personalised Problem Solver & Guide',
    tabSolver: 'Problem Solver',
    tabKB: 'Schemes & KB',
    tabUpdates: 'Latest Updates',
    tabSaved: 'Saved Plans',
    tabAdmin: 'Admin Refresher',
    disclaimerNotice: 'This is guidance only. Please verify details on the official website.',

    profileLabel: 'Profile',
    courseLabel: 'Course',
    incomeLabel: 'Income',
    stateLabel: 'State',
    editProfile: 'Edit Profile',
    newProblem: 'New problem',
    newProblemConfirm: 'Start a new problem session? This will reset the current conversation.',

    promptScholarshipLabel: 'Scholarship Eligibility',
    promptScholarshipQuery: 'Which scholarship can I apply for with income below ₹2.5 Lakhs?',
    promptIncomeCertLabel: 'Income Certificate',
    promptIncomeCertQuery: 'How do I apply for an official Income Certificate online or offline?',
    promptCasteCertLabel: 'Caste Certificate',
    promptCasteCertQuery: 'What documents are required to obtain an OBC / SC / ST caste certificate?',
    promptBankLabel: 'Zero-Balance Bank Account',
    promptBankQuery: 'How to open a PM Jan Dhan zero balance bank account?',
    promptMigrationLabel: 'College Migration Certificate',
    promptMigrationQuery: 'How to get a college migration certificate and transfer certificate?',
    promptAadhaarLabel: 'Aadhaar Phone Number Link',
    promptAadhaarQuery: 'How do I link or update my mobile number on my Aadhaar card?',

    welcomeGreeting:
      'Namaste & Welcome! I am your friendly helper. Please describe what problem you are facing in simple words (such as scholarships, income or caste certificate, opening a bank account, or college issues), and I will create a step-by-step personalized action plan for you.',
    inputPlaceholder: 'Describe your problem in your own words...',
    sendButton: 'Send',
    loadingMessage: 'Consulting official sources, government portals, and preparing your personalized plan...',

    sectionEligibility: '1. Eligibility & Why',
    sectionDocuments: '2. Required Documents Checklist',
    clickToCheckOff: 'Click to check off',
    sectionActionPlan: '3. Step-by-Step Action Plan & Deadlines',
    sectionMistakes: '4. Common Mistakes to Avoid:',
    officialPortalsTitle: 'Official Verified Websites & Portals:',
    missingDetailsNotice: 'To find your exact scheme and eligibility, please answer these quick questions:',

    copyPlan: 'Copy plan',
    copied: 'Copied!',
    downloadPlan: 'Download plan as text',
    changeLanguage: 'Change language',
    savePlan: 'Save plan & alert',
    savedAlertSuccess: 'Plan saved successfully! You can view it in the Saved Plans tab with deadline notifications.',
    alreadySaved: 'This plan is already in your saved plans.',

    modalProfileTitle: 'Your Profile Details',
    modalProfileDesc: 'These details help find exact eligibility for scholarships, fee concessions, and government certificates:',
    modalCourseLabel: 'Current Course / Occupation',
    modalIncomeLabel: 'Annual Family Income Range',
    modalCategoryLabel: 'Category / Community',
    modalStateLabel: 'State / Domicile',
    modalAgeLabel: 'Age',
    modalSaveButton: 'Save & Apply',

    kbTitle: 'Knowledge Base & Verified Schemes',
    kbDesc: 'Browse official scholarships, government benefits, certificates, and college procedures verified against official sources.',
    kbSearchPlaceholder: 'Search schemes, documents...',
    kbCatAll: 'All Schemes & Services',
    kbCatScholarships: 'Scholarships',
    kbCatDocs: 'Certificates & Documents',
    kbCatBanking: 'Banking & Loans',
    kbCatCollege: 'College Procedures',
    kbCatSocial: 'Social & Civic',
    whoIsEligible: 'Who Is Eligible',
    requiredDocuments: 'Required Documents',
    lastVerified: 'Last verified',
    officialVerifiedSource: 'Official Verified Source',
    visitPortal: 'Visit Portal',
    noMatchingSchemes: 'No matching schemes found.',

    updatesTitle: 'Latest Updates & Deadline Alerts',
    updatesDesc: 'Real-time verified announcements, scholarship deadline extensions, and newly launched government schemes.',
    filterProfileAnnouncements: 'Filter Announcements Relevant To Your Profile:',
    fetchLiveUpdates: 'Fetch Live Updates',
    searchingLive: 'Searching live sources...',
    deadlineNote: 'Deadline Note:',
    officialCircular: 'Official Government / University Circular',

    savedTitle: 'Saved Plans & Deadline Monitor',
    savedDesc: 'Keep track of your saved guidance plans and receive automated alerts when official application deadlines change.',
    checkDeadlines: 'Check Deadlines',
    checkingLive: 'Checking Live...',
    alertsLabel: 'Alerts',
    criticalDeadlineAlert: 'Automated Critical Deadline Notification:',
    noSavedPlansTitle: 'No saved plans yet',
    noSavedPlansDesc: 'When chatting in the Problem Solver, click "Save plan & alert" on any guidance solution to store it here with automated deadline notifications.',
    deadlineStatus: 'Deadline Status:',
    removePlanTooltip: 'Remove saved plan',
    automatedUpdatesActive: 'Automated updates active',
  },

  Hindi: {
    brandTitle: 'सामान्य लोग, सामान्य एआई',
    brandSubtitle: 'व्यक्तिगत समस्या निवारक और मार्गदर्शक',
    tabSolver: 'समस्या निवारक',
    tabKB: 'योजनाएं और ज्ञानकोष',
    tabUpdates: 'नवीनतम अपडेट',
    tabSaved: 'सहेजी गई योजनाएं',
    tabAdmin: 'व्यवस्थापक रिफ्रेशर',
    disclaimerNotice: 'यह केवल मार्गदर्शन है। कृपया आधिकारिक वेबसाइट पर विवरण सत्यापित करें।',

    profileLabel: 'प्रोफ़ाइल',
    courseLabel: 'कोर्स',
    incomeLabel: 'वार्षिक आय',
    stateLabel: 'राज्य',
    editProfile: 'प्रोफ़ाइल बदलें',
    newProblem: 'नई समस्या',
    newProblemConfirm: 'क्या आप नई समस्या शुरू करना चाहते हैं? इससे वर्तमान बातचीत रीसेट हो जाएगी।',

    promptScholarshipLabel: 'छात्रवृत्ति पात्रता',
    promptScholarshipQuery: '2.5 लाख से कम आय के लिए मैं कौन सी छात्रवृत्ति के लिए आवेदन कर सकता हूँ?',
    promptIncomeCertLabel: 'आय प्रमाण पत्र',
    promptIncomeCertQuery: 'आधिकारिक आय प्रमाण पत्र के लिए ऑनलाइन या ऑफलाइन आवेदन कैसे करें?',
    promptCasteCertLabel: 'जाति प्रमाण पत्र',
    promptCasteCertQuery: 'ओबीसी / एससी / एसटी जाति प्रमाण पत्र प्राप्त करने के लिए कौन से दस्तावेज चाहिए?',
    promptBankLabel: 'जन धन बैंक खाता',
    promptBankQuery: 'पीएम जन धन जीरो बैलेंस बैंक खाता कैसे खोलें?',
    promptMigrationLabel: 'कॉलेज माइग्रेशन सर्टिफिकेट',
    promptMigrationQuery: 'कॉलेज माइग्रेशन और ट्रांसफर सर्टिफिकेट कैसे प्राप्त करें?',
    promptAadhaarLabel: 'आधार में मोबाइल नंबर लिंक',
    promptAadhaarQuery: 'अपने आधार कार्ड में मोबाइल नंबर कैसे जोड़ें या अपडेट करें?',

    welcomeGreeting:
      'नमस्ते और स्वागत है! मैं आपका मित्रवत सहायक हूँ। कृपया अपनी समस्या सरल शब्दों में बताएं (जैसे छात्रवृत्ति, आय या जाति प्रमाण पत्र, बैंक खाता खोलना, या कॉलेज के मामले), और मैं आपके लिए चरण-दर-चरण कार्य योजना तैयार करूंगा।',
    inputPlaceholder: 'अपनी समस्या सरल शब्दों में यहाँ लिखें...',
    sendButton: 'भेजें',
    loadingMessage: 'आधिकारिक सरकारी पोर्टलों की जांच की जा रही है और आपकी व्यक्तिगत योजना तैयार हो रही है...',

    sectionEligibility: '1. पात्रता और कारण',
    sectionDocuments: '2. आवश्यक दस्तावेजों की सूची',
    clickToCheckOff: 'चिह्नित करने के लिए क्लिक करें',
    sectionActionPlan: '3. चरण-दर-चरण कार्य योजना और अंतिम तिथियां',
    sectionMistakes: '4. बचने योग्य सामान्य गलतियां:',
    officialPortalsTitle: 'आधिकारिक सत्यापित वेबसाइटें और पोर्टल:',
    missingDetailsNotice: 'सटीक योजना और पात्रता खोजने के लिए, कृपया इन छोटे सवालों के जवाब दें:',

    copyPlan: 'योजना कॉपी करें',
    copied: 'कॉपी हो गया!',
    downloadPlan: 'योजना टेक्स्ट में डाउनलोड करें',
    changeLanguage: 'भाषा बदलें',
    savePlan: 'सहेजें और अलर्ट लगाएं',
    savedAlertSuccess: 'योजना सफलतापूर्वक सहेजी गई! आप इसे सहेजी गई योजनाएं टैब में देख सकते हैं।',
    alreadySaved: 'यह योजना पहले से ही आपकी सूची में सहेजी गई है।',

    modalProfileTitle: 'आपकी प्रोफ़ाइल का विवरण',
    modalProfileDesc: 'ये विवरण छात्रवृत्ति और सरकारी प्रमाणपत्रों की सही पात्रता निर्धारित करने में मदद करते हैं:',
    modalCourseLabel: 'वर्तमान कोर्स / व्यवसाय',
    modalIncomeLabel: 'वार्षिक पारिवारिक आय श्रेणी',
    modalCategoryLabel: 'वर्ग / जाति श्रेणी',
    modalStateLabel: 'राज्य / निवास स्थान',
    modalAgeLabel: 'आयु',
    modalSaveButton: 'सहेजें और लागू करें',

    kbTitle: 'ज्ञानकोष और सत्यापित योजनाएं',
    kbDesc: 'आधिकारिक स्रोतों से सत्यापित छात्रवृत्ति, सरकारी लाभ, प्रमाण पत्र और कॉलेज प्रक्रियाओं को देखें।',
    kbSearchPlaceholder: 'योजनाएं, दस्तावेज खोजें...',
    kbCatAll: 'सभी योजनाएं और सेवाएं',
    kbCatScholarships: 'छात्रवृत्तियां',
    kbCatDocs: 'प्रमाण पत्र और दस्तावेज',
    kbCatBanking: 'बैंकिंग और ऋण',
    kbCatCollege: 'कॉलेज प्रक्रियाएं',
    kbCatSocial: 'सामाजिक और नागरिक',
    whoIsEligible: 'कौन पात्र है',
    requiredDocuments: 'आवश्यक दस्तावेज',
    lastVerified: 'अंतिम सत्यापन',
    officialVerifiedSource: 'आधिकारिक सत्यापित स्रोत',
    visitPortal: 'पोर्टल पर जाएं',
    noMatchingSchemes: 'कोई मेल खाती योजना नहीं मिली।',

    updatesTitle: 'नवीनतम अपडेट और समय-सीमा अलर्ट',
    updatesDesc: 'वास्तविक समय में सत्यापित घोषणाएं, छात्रवृत्ति की अंतिम तिथि का विस्तार और नई सरकारी योजनाएं।',
    filterProfileAnnouncements: 'अपनी प्रोफ़ाइल के अनुसार घोषणाएं देखें:',
    fetchLiveUpdates: 'ताज़ा अपडेट प्राप्त करें',
    searchingLive: 'सत्यापित स्रोतों से खोज जारी है...',
    deadlineNote: 'समय-सीमा विवरण:',
    officialCircular: 'आधिकारिक सरकारी / विश्वविद्यालय परिपत्र',

    savedTitle: 'सहेजी गई योजनाएं और समय-सीमा मॉनिटर',
    savedDesc: 'अपनी योजनाओं पर नज़र रखें और आधिकारिक आवेदन समय-सीमा में बदलाव होने पर अलर्ट प्राप्त करें।',
    checkDeadlines: 'समय-सीमा जांचें',
    checkingLive: 'जांच जारी है...',
    alertsLabel: 'अलर्ट',
    criticalDeadlineAlert: 'स्वचालित महत्वपूर्ण समय-सीमा सूचना:',
    noSavedPlansTitle: 'अभी तक कोई योजना सहेजी नहीं गई',
    noSavedPlansDesc: 'समस्या निवारक में चैट करते समय, समय-सीमा सूचनाओं के लिए "सहेजें और अलर्ट लगाएं" पर क्लिक करें।',
    deadlineStatus: 'समय-सीमा स्थिति:',
    removePlanTooltip: 'सहेजी गई योजना हटाएं',
    automatedUpdatesActive: 'स्वचालित अपडेट सक्रिय हैं',
  },

  Kannada: {
    brandTitle: 'ಸಾಮಾನ್ಯ ಜನತೆ, ಸಾಮಾನ್ಯ ಎಐ',
    brandSubtitle: 'ವೈಯಕ್ತಿಕ ಸಮಸ್ಯೆ ಪರಿಹಾರಕ ಮತ್ತು ಮಾರ್ಗದರ್ಶಿ',
    tabSolver: 'ಸಮಸ್ಯೆ ಪರಿಹಾರಕ',
    tabKB: 'ಯೋಜನೆಗಳು & ಮಾಹಿತಿ',
    tabUpdates: 'ಇತ್ತೀಚಿನ ನವೀಕರಣಗಳು',
    tabSaved: 'ಉಳಿಸಿದ ಯೋಜನೆಗಳು',
    tabAdmin: 'ಅಡ್ಮಿನ್ ರಿಫ್ರೆಶ್',
    disclaimerNotice: 'ಇದು ಕೇವಲ ಮಾರ್ಗದರ್ಶನ ಮಾತ್ರ. ದಯವಿಟ್ಟು ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.',

    profileLabel: 'ಪ್ರೊಫೈಲ್',
    courseLabel: 'ಕೋರ್ಸ್',
    incomeLabel: 'ಆದಾಯ',
    stateLabel: 'ರಾಜ್ಯ',
    editProfile: 'ಪ್ರೊಫೈಲ್ ಬದಲಾಯಿಸಿ',
    newProblem: 'ಹೊಸ ಸಮಸ್ಯೆ',
    newProblemConfirm: 'ಹೊಸ ಸಮಸ್ಯೆಯ ಸಂಭಾಷಣೆ ಆರಂಭಿಸಬೇಕೇ? ಇದರಿಂದ ಈಗಿನ ಮಾತುಕತೆ ಮರುಹೊಂದಿಸಲ್ಪಡುತ್ತದೆ.',

    promptScholarshipLabel: 'ವಿದ್ಯಾರ್ಥಿವೇತನ ಅರ್ಹತೆ',
    promptScholarshipQuery: '2.5 ಲಕ್ಷಕ್ಕಿಂತ ಕಡಿಮೆ ಆದಾಯವಿರುವ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಯಾವ ಸ್ಕಾಲರ್‌ಶಿಪ್ ಲಭ್ಯವಿದೆ?',
    promptIncomeCertLabel: 'ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ',
    promptIncomeCertQuery: 'ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ ಪಡೆಯಲು ಆನ್‌ಲೈನ್ ಅಥವಾ ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಹೇಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಬೇಕು?',
    promptCasteCertLabel: 'ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ',
    promptCasteCertQuery: 'ಒಬಿಸಿ / ಎಸ್ಸಿ / ಎಸ್ಟಿ ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ ಪಡೆಯಲು ಯಾವ ದಾಖಲೆಗಳು ಬೇಕು?',
    promptBankLabel: 'ಜನ ಧನ ಬ್ಯಾಂಕ್ ಖಾತೆ',
    promptBankQuery: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಜನ ಧನ ಝೀರೋ ಬ್ಯಾಲೆನ್ಸ್ ಬ್ಯಾಂಕ್ ಖಾತೆ ತೆರೆಯುವುದು ಹೇಗೆ?',
    promptMigrationLabel: 'ಕಾಲೇಜು ಮೈಗ್ರೇಶನ್ ಸರ್ಟಿಫಿಕೇಟ್',
    promptMigrationQuery: 'ಕಾಲೇಜು ವರ್ಗಾವಣೆ ಮತ್ತು ಮೈಗ್ರೇಷನ್ ಪ್ರಮಾಣಪತ್ರ ಪಡೆಯುವ ವಿಧಾನವೇನು?',
    promptAadhaarLabel: 'ಆಧಾರ್ ಮೊಬೈಲ್ ನಂಬರ್ ಲಿಂಕ್',
    promptAadhaarQuery: 'ಆಧಾರ್ ಕಾರ್ಡ್‌ಗೆ ಮೊಬೈಲ್ ನಂಬರ್ ಲಿಂಕ್ ಅಥವಾ ಅಪ್‌ಡೇಟ್ ಮಾಡುವುದು ಹೇಗೆ?',

    welcomeGreeting:
      'ನಮಸ್ಕಾರ ಮತ್ತು ಸುಸ್ವಾಗತ! ನಾನು ನಿಮ್ಮ ಆಪ್ತ ಸಹಾಯಕ. ನಿಮಗೆ ಎದುರಾಗಿರುವ ಸಮಸ್ಯೆಯನ್ನು ಸರಳ ಮಾತುಗಳಲ್ಲಿ ವಿವರಿಸಿ (ಉದಾಹರಣೆಗೆ ವಿದ್ಯಾರ್ಥಿವೇತನ, ಆದಾಯ ಅಥವಾ ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ, ಬ್ಯಾಂಕ್ ಖಾತೆ ಅಥವಾ ಕಾಲೇಜು ವಿಷಯಗಳು), ಮತ್ತು ನಾನು ನಿಮಗೆ ಹಂತ-ಹಂತದ ವೈಯಕ್ತಿಕ ಪರಿಹಾರ ಯೋಜನೆಯನ್ನು ಒದಗಿಸುತ್ತೇನೆ.',
    inputPlaceholder: 'ನಿಮ್ಮ ಸಮಸ್ಯೆಯನ್ನು ಸರಳವಾಗಿ ಇಲ್ಲಿ ಬರೆಯಿರಿ...',
    sendButton: 'ಕಳುಹಿಸಿ',
    loadingMessage: 'ಅಧಿಕೃತ ಸರ್ಕಾರಿ ವೆಬ್‌ಸೈಟ್‌ಗಳನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ ಮತ್ತು ನಿಮ್ಮ ಪರಿಹಾರ ಸಿದ್ಧವಾಗುತ್ತಿದೆ...',

    sectionEligibility: '1. ಅರ್ಹತೆ ಮತ್ತು ಕಾರಣ',
    sectionDocuments: '2. ಅಗತ್ಯ ದಾಖಲೆಗಳ ಪಟ್ಟಿ',
    clickToCheckOff: 'ಪೂರ್ಣಗೊಂಡದ್ದನ್ನು ಗುರುತು ಮಾಡಲು ಕ್ಲಿಕ್ ಮಾಡಿ',
    sectionActionPlan: '3. ಹಂತ-ಹಂತದ ಕ್ರಿಯಾ ಯೋಜನೆ ಮತ್ತು ಅಂತಿಮ ದಿನಾಂಕಗಳು',
    sectionMistakes: '4. ತಪ್ಪಿಸಬೇಕಾದ ಸಾಮಾನ್ಯ ತಪ್ಪುಗಳು:',
    officialPortalsTitle: 'ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ಗಳು ಮತ್ತು ಲಿಂಕ್‌ಗಳು:',
    missingDetailsNotice: 'ನಿಖರವಾದ ಯೋಜನೆ ಮತ್ತು ಅರ್ಹತೆಯನ್ನು ತಿಳಿಯಲು, ದಯವಿಟ್ಟು ಈ ಸರಳ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸಿ:',

    copyPlan: 'ಯೋಜನೆ ಕಾಪಿ ಮಾಡಿ',
    copied: 'ಕಾಪಿಯಾಗಿದೆ!',
    downloadPlan: 'ಟೆಕ್ಸ್ಟ್ ರೂಪದಲ್ಲಿ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ',
    changeLanguage: 'ಭಾಷೆ ಬದಲಾಯಿಸಿ',
    savePlan: 'ಉಳಿಸಿ & ಅಲರ್ಟ್ ಇಡಿ',
    savedAlertSuccess: 'ಯೋಜನೆ ಯಶಸ್ವಿಯಾಗಿ ಉಳಿಸಲಾಗಿದೆ! ನೀವು ಇದನ್ನು "ಉಳಿಸಿದ ಯೋಜನೆಗಳು" ಟ್ಯಾಬ್‌ನಲ್ಲಿ ನೋಡಬಹುದು.',
    alreadySaved: 'ಈ ಯೋಜನೆ ಈಗಾಗಲೇ ಉಳಿಸಿದ ಪಟ್ಟಿಯಲ್ಲಿದೆ.',

    modalProfileTitle: 'ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ವಿವರಗಳು',
    modalProfileDesc: 'ಈ ವಿವರಗಳು ವಿದ್ಯಾರ್ಥಿವೇತನ ಮತ್ತು ಸೌಲಭ್ಯಗಳ ನಿಖರ ಅರ್ಹತೆ ನಿರ್ಧರಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ:',
    modalCourseLabel: 'ಪ್ರಸ್ತುತ ಕೋರ್ಸ್ / ವೃತ್ತಿ',
    modalIncomeLabel: 'ಕುಟುಂಬದ ವಾರ್ಷಿಕ ಆದಾಯ ಶ್ರೇಣಿ',
    modalCategoryLabel: 'ವರ್ಗ / ಜಾತಿ ಪ್ರವರ್ಗ',
    modalStateLabel: 'ರಾಜ್ಯ / ವಾಸಸ್ಥಳ',
    modalAgeLabel: 'ವಯಸ್ಸು',
    modalSaveButton: 'ಉಳಿಸಿ & ಅನ್ವಯಿಸಿ',

    kbTitle: 'ಜ್ಞಾನಕೋಶ ಮತ್ತು ಪರಿಶೀಲಿತ ಯೋಜನೆಗಳು',
    kbDesc: 'ಸರ್ಕಾರದ ಅಧಿಕೃತ ಮೂಲಗಳಿಂದ ದೃಢೀಕರಿಸಲ್ಪಟ್ಟ ವಿದ್ಯಾರ್ಥಿವೇತನಗಳು, ಪ್ರಮಾಣಪತ್ರಗಳು ಮತ್ತು ಕಾಲೇಜು ಪ್ರಕ್ರಿಯೆಗಳನ್ನು ವೀಕ್ಷಿಸಿ.',
    kbSearchPlaceholder: 'ಯೋಜನೆಗಳು, ಪ್ರಮಾಣಪತ್ರ ಹುಡುಕಿ...',
    kbCatAll: 'ಎಲ್ಲಾ ಯೋಜನೆಗಳು & ಸೇವೆಗಳು',
    kbCatScholarships: 'ವಿದ್ಯಾರ್ಥಿವೇತನಗಳು',
    kbCatDocs: 'ಪ್ರಮಾಣಪತ್ರಗಳು ಮತ್ತು ದಾಖಲೆಗಳು',
    kbCatBanking: 'ಬ್ಯಾಂಕಿಂಗ್ & ಸಾಲಗಳು',
    kbCatCollege: 'ಕಾಲೇಜು ಪ್ರಕ್ರಿಯೆಗಳು',
    kbCatSocial: 'ಸಾಮಾಜಿಕ & ನಾಗರಿಕ ಸೇವೆಗಳು',
    whoIsEligible: 'ಯಾರು ಅರ್ಹರು',
    requiredDocuments: 'ಬೇಕಾಗುವ ದಾಖಲೆಗಳು',
    lastVerified: 'ಕೊನೆಯ ಪರಿಶೀಲನೆ',
    officialVerifiedSource: 'ಅಧಿಕೃತ ಪರಿಶೀಲಿತ ಮೂಲ',
    visitPortal: 'ವೆಬ್‌ಸೈಟ್‌ಗೆ ಭೇಟಿ ನೀಡಿ',
    noMatchingSchemes: 'ಯಾವುದೇ ಯೋಜನೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ.',

    updatesTitle: 'ಇತ್ತೀಚಿನ ನವೀಕರಣಗಳು ಮತ್ತು ಅಂತಿಮ ದಿನಾಂಕಗಳು',
    updatesDesc: 'ನೈಜ ಸಮಯದಲ್ಲಿ ನವೀಕರಿಸಲಾದ ವಿದ್ಯಾರ್ಥಿವೇತನ ಗಡುವು ವಿಸ್ತರಣೆ ಮತ್ತು ಹೊಸ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ಮಾಹಿತಿ.',
    filterProfileAnnouncements: 'ನಿಮ್ಮ ಪ್ರೊಫೈಲ್‌ಗೆ ಸಂಬಂಧಿಸಿದ ಪ್ರಕಟಣೆಗಳನ್ನು ಫಿಲ್ಟರ್ ಮಾಡಿ:',
    fetchLiveUpdates: 'ಲೈವ್ ಅಪ್‌ಡೇಟ್ ಪಡೆಯಿರಿ',
    searchingLive: 'ಲೈವ್ ಮೂಲಗಳಿಂದ ಹುಡುಕಲಾಗುತ್ತಿದೆ...',
    deadlineNote: 'ಗಡುವು ಮಾಹಿತಿ:',
    officialCircular: 'ಅಧಿಕೃತ ಸರ್ಕಾರಿ / ವಿಶ್ವವಿದ್ಯಾಲಯ ಸುತ್ತೋಲೆ',

    savedTitle: 'ಉಳಿಸಿದ ಯೋಜನೆಗಳು ಮತ್ತು ಗಡುವು ಮಾನಿಟರ್',
    savedDesc: 'ನಿಮ್ಮ ಉಳಿಸಿದ ಯೋಜನೆಗಳನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ ಮತ್ತು ಅಂತಿಮ ದಿನಾಂಕಗಳಲ್ಲಿ ಬದಲಾವಣೆಯಾದಾಗ ಸ್ವಯಂಚಾಲಿತ ಸೂಚನೆ ಪಡೆಯಿರಿ.',
    checkDeadlines: 'ಗಡುವು ಪರಿಶೀಲಿಸಿ',
    checkingLive: 'ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...',
    alertsLabel: 'ಅಲರ್ಟ್‌ಗಳು',
    criticalDeadlineAlert: 'ಸ್ವಯಂಚಾಲಿತ ಪ್ರಮುಖ ಗಡುವು ಸೂಚನೆ:',
    noSavedPlansTitle: 'ಯಾವುದೇ ಯೋಜನೆಗಳು ಉಳಿಸಿಲ್ಲ',
    noSavedPlansDesc: 'ಸಮಸ್ಯೆ ಪರಿಹಾರಕದಲ್ಲಿ ಮಾರ್ಗದರ್ಶನ ಸಿಕ್ಕಾಗ, ಗಡುವು ಸೂಚನೆ ಪಡೆಯಲು "ಉಳಿಸಿ & ಅಲರ್ಟ್ ಇಡಿ" ಕ್ಲಿಕ್ ಮಾಡಿ.',
    deadlineStatus: 'ಗಡುವು ಸ್ಥಿತಿ:',
    removePlanTooltip: 'ಉಳಿಸಿದ ಯೋಜನೆ ತೆಗೆದುಹಾಕಿ',
    automatedUpdatesActive: 'ಸ್ವಯಂಚಾಲಿತ ಅಪ್‌ಡೇಟ್‌ಗಳು ಸಕ್ರಿಯವಾಗಿವೆ',
  },

  Tamil: {
    brandTitle: 'சாதாரண மக்கள், பொது ஏஐ',
    brandSubtitle: 'தனிப்பயனாக்கப்பட்ட பிரச்சனை தீர்ப்பான் மற்றும் வழிகாட்டி',
    tabSolver: 'பிரச்சனை தீர்ப்பான்',
    tabKB: 'திட்டங்கள் & வழிகாட்டி',
    tabUpdates: 'சமீபத்திய அறிவிப்புகள்',
    tabSaved: 'சேமிக்கப்பட்ட திட்டங்கள்',
    tabAdmin: 'நிர்வாக புதுப்பிப்பு',
    disclaimerNotice: 'இது வழிகாட்டல் மட்டுமே. அதிகாரப்பூர்வ இணையதளத்தில் விவரங்களை சரிபார்க்கவும்.',

    profileLabel: 'சுயவிவரம்',
    courseLabel: 'படிப்பு',
    incomeLabel: 'வருமானம்',
    stateLabel: 'மாநிலம்',
    editProfile: 'சுயவிவரம் மாற்று',
    newProblem: 'புதிய பிரச்சனை',
    newProblemConfirm: 'புதிய பிரச்சனை அமர்வைத் தொடங்க விரும்புகிறீர்களா? இது தற்போதைய உரையாடலை மீட்டமைக்கும்.',

    promptScholarshipLabel: 'கல்வி உதவித்தொகை தகுதி',
    promptScholarshipQuery: '2.5 லட்சத்திற்கு குறைவான வருமானத்திற்கு என்ன கல்வி உதவித்தொகை கிடைக்கும்?',
    promptIncomeCertLabel: 'வருமானச் சான்றிதழ்',
    promptIncomeCertQuery: 'அதிகாரப்பூர்வ வருமானச் சான்றிதழுக்கு ஆன்லைனில் எவ்வாறு விண்ணப்பிப்பது?',
    promptCasteCertLabel: 'சாதிச் சான்றிதழ்',
    promptCasteCertQuery: 'ஓபிசி / எஸ்சி / எஸ்டி சாதிச் சான்றிதழ் பெற என்ன ஆவணங்கள் தேவை?',
    promptBankLabel: 'ஜன் தன் வங்கி கணக்கு',
    promptBankQuery: 'பூஜ்ஜிய இருப்பு ஜன் தன் வங்கிக் கணக்கை எவ்வாறு தொடங்குவது?',
    promptMigrationLabel: 'கல்லூரி இடம்பெயர்வு சான்றிதழ்',
    promptMigrationQuery: 'கல்லூரி இடம்பெயர்வு மற்றும் மாற்றுச் சான்றிதழ் பெறுவது எப்படி?',
    promptAadhaarLabel: 'ஆதார் மொபைல் எண் இணைப்பு',
    promptAadhaarQuery: 'ஆதார் அட்டையில் மொபைல் எண்ணை எவ்வாறு இணைப்பது அல்லது மாற்றுவது?',

    welcomeGreeting:
      'வணக்கம் மற்றும் நல்வரவு! நான் உங்கள் நண்பன். உங்களுக்கு உள்ள பிரச்சனையை எளிய வார்த்தைகளில் விவரியுங்கள் (கல்வி உதவித்தொகை, சான்றிதழ்கள், வங்கி கணக்கு போன்றவை), நான் உங்களுக்கான படிப்படியான செயல் திட்டத்தை வழங்குவேன்.',
    inputPlaceholder: 'உங்கள் பிரச்சனையை எளிய தமிழில் இங்கே தட்டச்சு செய்யவும்...',
    sendButton: 'அனுப்பு',
    loadingMessage: 'அதிகாரப்பூர்வ அரசு தளங்களை சரிபார்த்து உங்களுக்கான திட்டம் தயாராகிறது...',

    sectionEligibility: '1. தகுதி மற்றும் காரணம்',
    sectionDocuments: '2. தேவையான ஆவணங்களின் பட்டியல்',
    clickToCheckOff: 'சரிபார்க்க கிளிக் செய்யவும்',
    sectionActionPlan: '3. படிப்படியான செயல் திட்டம் மற்றும் காலக்கெடு',
    sectionMistakes: '4. தவிர்க்க வேண்டிய பொதுவான தவறுகள்:',
    officialPortalsTitle: 'அதிகாரப்பூர்வ இணையதளங்கள்:',
    missingDetailsNotice: 'சரியான திட்டத்தை கண்டறிய, தயவுசெய்து இந்த எளிய கேள்விகளுக்கு பதிலளிக்கவும்:',

    copyPlan: 'திட்டத்தை நகலெடு',
    copied: 'நகலெடுக்கப்பட்டது!',
    downloadPlan: 'உரையாக பதிவிறக்கு',
    changeLanguage: 'மொழி மாற்று',
    savePlan: 'சேமி & எச்சரிக்கை அமை',
    savedAlertSuccess: 'திட்டம் வெற்றிகரமாக சேமிக்கப்பட்டது! சேமிக்கப்பட்ட திட்டங்கள் பக்கத்தில் இதைக் காணலாம்.',
    alreadySaved: 'இந்த திட்டம் ஏற்கனவே சேமிக்கப்பட்டுள்ளது.',

    modalProfileTitle: 'உங்கள் சுயவிவர விவரங்கள்',
    modalProfileDesc: 'இந்த விவரங்கள் கல்வி உதவித்தொகை மற்றும் அரசு சான்றிதழ்களின் துல்லியமான தகுதியை கண்டறிய உதவுகின்றன:',
    modalCourseLabel: 'தற்போதைய படிப்பு / தொழில்',
    modalIncomeLabel: 'குடும்ப ஆண்டு வருமான வரம்பு',
    modalCategoryLabel: 'பிரிவு / சமூகப் பிரிவு',
    modalStateLabel: 'மாநிலம் / இருப்பிடம்',
    modalAgeLabel: 'வயது',
    modalSaveButton: 'சேமித்து பயன்படுத்து',

    kbTitle: 'திட்டங்கள் மற்றும் அறிவுத் தளம்',
    kbDesc: 'அதிகாரப்பூர்வ அரசு ஆதாரங்களால் சரிபார்க்கப்பட்ட உதவித்தொகைகள், சான்றிதழ்கள் மற்றும் நடைமுறைகளை உலாவவும்.',
    kbSearchPlaceholder: 'திட்டங்கள், ஆவணங்களைத் தேடுங்கள்...',
    kbCatAll: 'அனைத்து திட்டங்களும் சேவைகளும்',
    kbCatScholarships: 'கல்வி உதவித்தொகை',
    kbCatDocs: 'சான்றிதழ்கள் மற்றும் ஆவணங்கள்',
    kbCatBanking: 'வங்கி மற்றும் கடன்கள்',
    kbCatCollege: 'கல்லூரி நடைமுறைகள்',
    kbCatSocial: 'சமூக மற்றும் குடிமை சேவைகள்',
    whoIsEligible: 'யார் தகுதியானவர்',
    requiredDocuments: 'தேவையான ஆவணங்கள்',
    lastVerified: 'கடைசி சரிபார்ப்பு',
    officialVerifiedSource: 'அதிகாரப்பூர்வ சரிபார்க்கப்பட்ட தளம்',
    visitPortal: 'தளத்திற்குச் செல்லவும்',
    noMatchingSchemes: 'பொருத்தமான திட்டங்கள் எதுவும் கிடைக்கவில்லை.',

    updatesTitle: 'சமீபத்திய அறிவிப்புகள் மற்றும் காலக்கெடு எச்சரிக்கைகள்',
    updatesDesc: 'உதவித்தொகை காலக்கெடு நீட்டிப்புகள் மற்றும் புதிய அரசு திட்டங்கள் குறித்த நேரடித் தகவல்கள்.',
    filterProfileAnnouncements: 'உங்கள் சுயவிவரத்திற்கு பொருத்தமான அறிவிப்புகளைப் பார்க்கவும்:',
    fetchLiveUpdates: 'நேரலைத் தகவல்களைப் பெறு',
    searchingLive: 'அதிகாரப்பூர்வ தளங்களில் தேடப்படுகிறது...',
    deadlineNote: 'காலக்கெடு தகவல்:',
    officialCircular: 'அதிகாரப்பூர்வ அரசு / பல்கலைக்கழக சுற்றறிக்கை',

    savedTitle: 'சேமிக்கப்பட்ட திட்டங்கள் மற்றும் காலக்கெடு கண்காணிப்பு',
    savedDesc: 'சேமித்த திட்டங்களைக் கண்காணித்து, விண்ணப்பக் காலக்கெடுவில் மாற்றங்கள் ஏற்படும் போது எச்சரிக்கைகளைப் பெறுங்கள்.',
    checkDeadlines: 'காலக்கெடு சரிபார்',
    checkingLive: 'சரிபார்க்கப்படுகிறது...',
    alertsLabel: 'எச்சரிக்கைகள்',
    criticalDeadlineAlert: 'தானியங்கி முக்கிய காலக்கெடு அறிவிப்பு:',
    noSavedPlansTitle: 'சேமிக்கப்பட்ட திட்டங்கள் எதுவும் இல்லை',
    noSavedPlansDesc: 'தீர்வு கிடைத்ததும், காலக்கெடு எச்சரிக்கைகளைப் பெற "சேமி & எச்சரிக்கை அமை" என்பதைக் கிளிக் செய்யவும்.',
    deadlineStatus: 'காலக்கெடு நிலை:',
    removePlanTooltip: 'திட்டத்தை நீக்கு',
    automatedUpdatesActive: 'தானியங்கி எச்சரிக்கைகள் செயலில் உள்ளன',
  },

  Telugu: {
    brandTitle: 'సాధారణ ప్రజలు, సాధారణ ఏఐ',
    brandSubtitle: 'వ్యక్తిగత సమస్య పరిష్కారి మరియు మార్గదర్శి',
    tabSolver: 'సమస్య పరిష్కారి',
    tabKB: 'పథకాలు & నాలెడ్జ్ బేస్',
    tabUpdates: 'తాజా నవీకరణలు',
    tabSaved: 'భద్రపరిచిన ప్రణాళికలు',
    tabAdmin: 'అడ్మిన్ రిఫ్రెషర్',
    disclaimerNotice: 'ఇది మార్గదర్శకత్వం మాత్రమే. దయచేసి అధికారిక వెబ్‌సైట్‌లో వివరాలను ధృవీకరించండి.',

    profileLabel: 'ప్రొఫైల్',
    courseLabel: 'కోర్సు',
    incomeLabel: 'ఆదాయం',
    stateLabel: 'రాష్ట్రం',
    editProfile: 'ప్రొఫైల్ మార్చండి',
    newProblem: 'కొత్త సమస్య',
    newProblemConfirm: 'కొత్త సమస్య సెషన్ ప్రారంభించాలనుకుంటున్నారా? ఇది ప్రస్తుత సంభాషణను రీసెట్ చేస్తుంది.',

    promptScholarshipLabel: 'స్కాలర్‌షిప్ అర్హత',
    promptScholarshipQuery: '2.5 లక్షల లోపు ఆదాయం ఉన్నవారికి ఏ స్కాలర్‌షిప్ లభిస్తుంది?',
    promptIncomeCertLabel: 'ఆదాయ ధృవీకరణ పత్రం',
    promptIncomeCertQuery: 'అధికారిక ఆదాయ ధృవీకరణ పత్రం కోసం ఆన్‌లైన్ లేదా ఆఫ్‌లైన్‌లో ఎలా దరఖాస్తు చేయాలి?',
    promptCasteCertLabel: 'కుల ధృవీకరణ పత్రం',
    promptCasteCertQuery: 'ఓబీసీ / ఎస్సీ / ఎస్టీ కుల ధృవీకరణ పత్రం పొందడానికి ఏ పత్రాలు కావాలి?',
    promptBankLabel: 'జన్ ధన్ బ్యాంక్ ఖాతా',
    promptBankQuery: 'ప్రధాన మంత్రి జన్ ధన్ జీరో బ్యాలెన్స్ బ్యాంక్ ఖాతా ఎలా తెరవాలి?',
    promptMigrationLabel: 'కాలేజీ మైగ్రేషన్ సర్టిఫికేట్',
    promptMigrationQuery: 'కాలేజీ మైగ్రేషన్ మరియు బదిలీ సర్టిఫికేట్ ఎలా పొందాలి?',
    promptAadhaarLabel: 'ఆధార్ మొబైల్ నంబర్ లింక్',
    promptAadhaarQuery: 'ఆధార్ కార్డులో మొబైల్ నంబర్‌ను ఎలా అనుసంధానించాలి లేదా అప్‌డేట్ చేయాలి?',

    welcomeGreeting:
      'నమస్కారం మరియు స్వాగతం! నేను మీ స్నేహపూర్వక సహాయకుడిని. మీకు ఎదురవుతున్న సమస్యను సరళమైన మాటలలో వివరించండి (ఉదాహరణకు స్కాలర్‌షిప్‌లు, ధృవీకరణ పత్రాలు, బ్యాంక్ ఖాతా లేదా కాలేజీ సమస్యలు), నేను మీ కోసం దశలవారీ ప్రణాళికను సిద్ధం చేస్తాను.',
    inputPlaceholder: 'మీ సమస్యను ఇక్కడ తెలుగులో లేదా మీ మాటల్లో రాయండి...',
    sendButton: 'పంపు',
    loadingMessage: 'అధికారిక ప్రభుత్వ పోర్టల్‌లను పరిశీలిస్తున్నాము మరియు మీ పరిష్కారాన్ని సిద్ధం చేస్తున్నాము...',

    sectionEligibility: '1. అర్హత మరియు కారణం',
    sectionDocuments: '2. అవసరమైన పత్రాల జాబితా',
    clickToCheckOff: 'టిక్ చేయడానికి క్లిక్ చేయండి',
    sectionActionPlan: '3. దశలవారీ కార్యాచరణ ప్రణాళిక మరియు గడువులు',
    sectionMistakes: '4. నివారించాల్సిన సాధారణ తప్పులు:',
    officialPortalsTitle: 'అధికారిక వెబ్‌సైట్‌లు & పోర్టల్‌లు:',
    missingDetailsNotice: 'ఖచ్చితమైన పథకం మరియు అర్హతను కనుగొనడానికి, దయచేసి ఈ ప్రశ్నలకు సమాధానం ఇవ్వండి:',

    copyPlan: 'ప్లాన్ కాపీ చేయండి',
    copied: 'కాపీ చేయబడింది!',
    downloadPlan: 'టెక్స్ట్‌గా డౌన్‌లోడ్ చేయండి',
    changeLanguage: 'భాష మార్చండి',
    savePlan: 'సేవ్ & హెచ్చరిక సెట్ చేయండి',
    savedAlertSuccess: 'ప్రణాళిక విజయవంతంగా భద్రపరచబడింది! మీరు దీన్ని "భద్రపరిచిన ప్రణాళికలు" ట్యాబ్‌లో చూడవచ్చు.',
    alreadySaved: 'ఈ ప్రణాళిక ఇప్పటికే మీ జాబితాలో భద్రపరచబడింది.',

    modalProfileTitle: 'మీ ప్రొఫైల్ వివరాలు',
    modalProfileDesc: 'ఈ వివరాలు స్కాలర్‌షిప్‌లు మరియు ప్రభుత్వ ప్రయోజనాల సరైన అర్హతను గుర్తించడంలో సహాయపడతాయి:',
    modalCourseLabel: 'ప్రస్తుత కోర్సు / వృత్తి',
    modalIncomeLabel: 'కుటుంబ వార్షిక ఆదాయ శ్రేణి',
    modalCategoryLabel: 'వర్గం / కమ్యూనిటీ',
    modalStateLabel: 'రాష్ట్రం / నివాసం',
    modalAgeLabel: 'వయస్సు',
    modalSaveButton: 'సేవ్ & వర్తింపజేయండి',

    kbTitle: 'నాలెడ్జ్ బేస్ & ధృవీకరించబడిన పథకాలు',
    kbDesc: 'అధికారిక ప్రభుత్వ మూలాల ద్వారా ధృవీకరించబడిన స్కాలర్‌షిప్‌లు, ప్రయోజనాలు మరియు ప్రక్రియలను చూడండి.',
    kbSearchPlaceholder: 'పథకాలు, పత్రాలను శోధించండి...',
    kbCatAll: 'అన్ని పథకాలు & సేవలు',
    kbCatScholarships: 'స్కాలర్‌షిప్‌లు',
    kbCatDocs: 'ధృవీకరణ పత్రాలు & పత్రాలు',
    kbCatBanking: 'బ్యాంకింగ్ & రుణాలు',
    kbCatCollege: 'కాలేజీ ప్రక్రియలు',
    kbCatSocial: 'సామాజిక & పౌర సేవలు',
    whoIsEligible: 'ఎవరు అర్హులు',
    requiredDocuments: 'కావలసిన పత్రాలు',
    lastVerified: 'చివరి ధృవీకరణ',
    officialVerifiedSource: 'అధికారిక ధృవీకరించబడిన మూలం',
    visitPortal: 'పోర్టల్‌ని సందర్శించండి',
    noMatchingSchemes: 'సరిపోలే పథకాలు ఏవీ కనుగొనబడలేదు.',

    updatesTitle: 'తాజా నవీకరణలు & గడువు హెచ్చరికలు',
    updatesDesc: 'స్కాలర్‌షిప్ గడువు పొడిగింపులు మరియు కొత్త ప్రభుత్వ పథకాల ప్రత్యక్ష అధికారిక సమాచారం.',
    filterProfileAnnouncements: 'మీ ప్రొఫైల్‌కు సంబంధించిన ప్రకటనలను ఫిల్టర్ చేయండి:',
    fetchLiveUpdates: 'తాజా అప్‌డేట్‌లను పొందండి',
    searchingLive: 'లైవ్ సోర్స్‌ల నుండి వెతుకుతున్నాము...',
    deadlineNote: 'గడువు సమాచారం:',
    officialCircular: 'అధికారిక ప్రభుత్వ / విశ్వవిద్యాలయ సర్క్యులర్',

    savedTitle: 'భద్రపరిచిన ప్రణాళికలు & గడువు మానిటర్',
    savedDesc: 'మీ ప్లాన్‌లను ట్రాక్ చేయండి మరియు దరఖాస్తు గడువులలో మార్పులు వచ్చినప్పుడు హెచ్చరికలను పొందండి.',
    checkDeadlines: 'గడువులను తనిఖీ చేయండి',
    checkingLive: 'తనిఖీ చేస్తోంది...',
    alertsLabel: 'హెచ్చరికలు',
    criticalDeadlineAlert: 'స్వయంచాలక ముఖ్యమైన గడువు హెచ్చరిక:',
    noSavedPlansTitle: 'ఇంకా ఎలాంటి ప్రణాళికలు భద్రపరచలేదు',
    noSavedPlansDesc: 'సమస్య పరిష్కారిలో పరిష్కారం పొందినప్పుడు, గడువు హెచ్చరికలను పొందడానికి "సేవ్ & హెచ్చరిక సెట్ చేయండి" క్లిక్ చేయండి.',
    deadlineStatus: 'గడువు స్థితి:',
    removePlanTooltip: 'ప్లాన్‌ను తీసివేయండి',
    automatedUpdatesActive: 'స్వయంచాలక అప్‌డేట్‌లు సక్రియంగా ఉన్నాయి',
  },
};
