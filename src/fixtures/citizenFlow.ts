import { DocumentItem, ExtractedSlot, Language } from './types';

export const CITIZEN_PROFILE = {
  name: 'Ramesh K.',
  maskedAadhaar: 'XXXX-XXXX-4471',
  maskedPhone: '+91 98XXX-XX312',
  district: 'Jaipur (Rural), Rajasthan',
  caseId: 'SYN-CASE-2026-0419',
};

export const INTAKE_COPY: Record<
  Language,
  {
    headerSubtitle: string;
    voiceUtterance: string;
    aiReply: string;
    factsTitle: string;
    readbackHeader: string;
    readbackQuestion: string;
    btnYes: string;
    btnNo: string;
    listenLabel: string;
    micPrompt: string;
    consentTitle: string;
    consentSubtitle: string;
    consentDestinationLabel: string;
    consentActionLabel: string;
    consentRuleLine: string;
    btnApproveTap: string;
    btnApproveVoice: string;
  }
> = {
  hinglish: {
    headerSubtitle: 'Simulated chat · Voice-first Sahayak',
    voiceUtterance:
      'Main Jaipur ka chhota kisan hoon, meri beti college ja rahi hai, koi sarkari yojana mil sakti hai?',
    aiReply:
      'Samajh gaya ji. Maine aapki jaankari note kar li hai. Aay (income) verify karne ke liye ek baar sun kar confirm karein:',
    factsTitle: 'Samjhe Gaye Tathya (Extracted Slots)',
    readbackHeader: 'Bolkar Puchha Gaya Read-Back (Verify)',
    readbackQuestion:
      'Maine yeh suna: saalana aay Rs 1,20,000 (Synthetic). Sahi hai?',
    btnYes: 'Haan, sahi',
    btnNo: 'Nahi, badlo',
    listenLabel: 'Sunein (Audio)',
    micPrompt: 'Bolne ke liye dabayein · Tap to speak',
    consentTitle: 'Aapki Manzoori Zaroori Hai (Consent Gate)',
    consentSubtitle:
      'Bina aapki manzoori ke koi bhi jaankari aage nahi bheji jaayegi.',
    consentDestinationLabel: 'Bhejne ki jagah (Destination)',
    consentActionLabel: 'Kya kaam hoga (Action)',
    consentRuleLine:
      'Sirf Tracking Agent hi aapka form bhej sakta hai — woh bhi is consent token ke saath.',
    btnApproveTap: 'Dabaakar Manzoori Dein',
    btnApproveVoice: 'Bolkar Manzoori Dein ("Haan Bhejo")',
  },
  hi: {
    headerSubtitle: 'सिमुलेटेड चैट · आवाज़ सहायक',
    voiceUtterance:
      'मैं जयपुर का छोटा किसान हूँ, मेरी बेटी कॉलेज जा रही है, कोई सरकारी योजना मिल सकती है?',
    aiReply:
      'समझ गया जी। मैंने आपकी जानकारी लिख ली है। वार्षिक आय की पुष्टि के लिए कृपया सुनकर हाँ या ना बताएं:',
    factsTitle: 'समझे गए तथ्य (Extracted Slots)',
    readbackHeader: 'सुनकर पुष्टि करें (Read-Back)',
    readbackQuestion:
      'मैंने यह सुना: सालाना आय ₹1,20,000 (Synthetic)। क्या यह सही है?',
    btnYes: 'हाँ, सही है',
    btnNo: 'नहीं, बदलें',
    listenLabel: 'सुनें (Audio)',
    micPrompt: 'बोलने के लिए दबाएं · माइक चालू करें',
    consentTitle: 'आपकी मंज़ूरी ज़रूरी है (Consent Gate)',
    consentSubtitle:
      'आपकी स्पष्ट अनुमति के बिना कोई भी दस्तावेज़ या जानकारी नहीं भेजी जाएगी।',
    consentDestinationLabel: 'भेजने का पोर्टल (Destination)',
    consentActionLabel: 'की जाने वाली कार्रवाई (Action)',
    consentRuleLine:
      'केवल ट्रैकिंग एजेंट (Tracking Agent) ही वैध कंसेंट टोकन के साथ आवेदन जमा कर सकता है।',
    btnApproveTap: 'टैप करके मंज़ूरी दें',
    btnApproveVoice: 'बोलकर मंज़ूरी दें ("हाँ भेजें")',
  },
  en: {
    headerSubtitle: 'Simulated chat · Voice-first Assistant',
    voiceUtterance:
      'I am a small farmer from Jaipur, my daughter is starting college — is there any government scheme we may qualify for?',
    aiReply:
      'Understood. I have noted your details. Please listen and confirm your annual household income before we check official rules:',
    factsTitle: 'Facts Extracted (Structured Slots)',
    readbackHeader: 'Mandatory Read-Back Confirmation',
    readbackQuestion:
      'I heard: annual household income Rs 1,20,000 (Synthetic). Is this correct?',
    btnYes: 'Yes, correct',
    btnNo: 'No, change it',
    listenLabel: 'Listen (Audio)',
    micPrompt: 'Tap microphone to speak in Hindi / Hinglish',
    consentTitle: 'Citizen Consent Gate Required',
    consentSubtitle:
      'Nothing is submitted or shared until you grant explicit approval.',
    consentDestinationLabel: 'Destination Portal',
    consentActionLabel: 'Action to Execute',
    consentRuleLine:
      'Only the deterministic Tracking Agent can submit, and only with this signed consent token.',
    btnApproveTap: 'Approve by Tap',
    btnApproveVoice: 'Approve by Voice ("Yes, Submit")',
  },
};

export const EXTRACTED_SLOTS: ExtractedSlot[] = [
  {
    key: 'location',
    label: { hinglish: 'Jagah (Location)', hi: 'स्थान', en: 'Location' },
    value: { hinglish: 'Jaipur (Rural)', hi: 'जयपुर (ग्रामीण)', en: 'Jaipur (Rural)' },
    confidence: 0.97,
    status: 'captured',
  },
  {
    key: 'occupation',
    label: { hinglish: 'Kaam (Occupation)', hi: 'व्यवसाय', en: 'Occupation' },
    value: { hinglish: 'Small Farmer', hi: 'छोटा किसान', en: 'Small Farmer' },
    confidence: 0.94,
    status: 'captured',
  },
  {
    key: 'dependent',
    label: { hinglish: 'Aashrit (Dependent)', hi: 'आश्रित', en: 'Dependent' },
    value: {
      hinglish: 'Daughter · Entering College',
      hi: 'बेटी · कॉलेज प्रवेश',
      en: 'Daughter · Entering College',
    },
    confidence: 0.91,
    status: 'captured',
  },
  {
    key: 'income',
    label: { hinglish: 'Saalana Aay (Income)', hi: 'वार्षिक आय', en: 'Annual Income' },
    value: {
      hinglish: 'Pending confirmation',
      hi: 'पुष्टि बाकी है',
      en: 'Pending confirmation',
    },
    confidence: null,
    status: 'pending',
  },
];

export const DOCUMENTS_LIST: DocumentItem[] = [
  {
    id: 'doc-income',
    name: {
      hinglish: 'Aay Praman Patra (Income Certificate)',
      hi: 'आय प्रमाण पत्र',
      en: 'Income Certificate (Tehsil)',
    },
    source: 'e-Mitra Counter',
    status: 'expired',
    ocrConfidence: 0.88,
    ocrExtractedText: 'Ramesh Kumar · ₹1,20,000/yr · Valid till 31 Mar 2025 (Synthetic)',
    alertTitle: 'EXPIRED — Valid till 31 Mar 2025 (Synthetic)',
    alertDetail: 'Scheme rule DEMO-VS-1.4 requires a certificate issued within the last 12 months.',
    actionStep: 'Inserted Step #1: Renew Income Certificate at nearest e-Mitra Kendra before final upload.',
  },
  {
    id: 'doc-admission',
    name: {
      hinglish: 'College Admission Fee Receipt',
      hi: 'कॉलेज प्रवेश शुल्क रसीद',
      en: 'College Admission Fee Receipt',
    },
    source: 'Device Upload (Simulated)',
    status: 'compressed',
    ocrConfidence: 0.94,
    ocrExtractedText: 'Priya Kumari · B.A. Year 1 · Govt. Girls College Jaipur (Synthetic)',
    alertTitle: 'Auto-compressed for portal limit (6.8 MB → 1.4 MB · Synthetic)',
    alertDetail: 'Legibility verified after compression (300 DPI grayscale).',
    sizeBeforeMb: 6.8,
    sizeAfterMb: 1.4,
  },
  {
    id: 'doc-ration',
    name: {
      hinglish: 'Jan Aadhaar / Ration Card',
      hi: 'जन आधार / राशन कार्ड',
      en: 'Jan Aadhaar / Ration Card',
    },
    source: 'DigiLocker (Simulated)',
    status: 'mismatch',
    ocrConfidence: 0.92,
    ocrExtractedText: 'Name read: "Ramesh Kr." vs Voice profile: "Ramesh Kumar" (Synthetic)',
    alertTitle: 'Minor spelling variation flagged for review',
    alertDetail: 'Initials "Kr." vs "Kumar" — editable below or attach self-declaration.',
  },
  {
    id: 'doc-aadhaar',
    name: {
      hinglish: 'Citizen Aadhaar (Masked e-KYC)',
      hi: 'नागरिक आधार (मास्क्ड)',
      en: 'Citizen Aadhaar (Masked e-KYC)',
    },
    source: 'DigiLocker (Simulated)',
    status: 'verified',
    ocrConfidence: 0.99,
    ocrExtractedText: 'ID: XXXX-XXXX-4471 · Jaipur Rural · Legible',
  },
];

export const CONSENT_FIELDS = [
  {
    field: 'Applicant Masked ID',
    value: 'XXXX-XXXX-4471 (Synthetic)',
    source: 'DigiLocker (Simulated)',
  },
  {
    field: 'District & Tehsil',
    value: 'Jaipur Rural, Rajasthan',
    source: 'Voice Intake (0.97)',
  },
  {
    field: 'Dependent Education',
    value: 'Daughter · B.A. Year 1 (Receipt verified)',
    source: 'Document OCR (0.94)',
  },
  {
    field: 'Declared Annual Income',
    value: '₹1,20,000 (Synthetic · Read-back confirmed)',
    source: 'Voice Read-Back',
  },
];

export const TRACKING_TIMELINE = [
  {
    id: 't1',
    time: '10:14:02',
    state: 'error' as const,
    title: '503 Service Unavailable — GovPortal (Simulated)',
    detail: 'Upstream state scholarship gateway timed out after 8s.',
    badge: 'SYSTEM RECOVERY',
  },
  {
    id: 't2',
    time: '10:14:09',
    state: 'retry' as const,
    title: 'Retrying with same idempotency key (no duplicate)',
    detail: 'Key: IDEM-SYN-4471-VS01 · Consent token: CNS-9914-OK',
    badge: 'DETERMINISTIC RULE',
  },
  {
    id: 't3',
    time: '10:14:12',
    state: 'success' as const,
    title: 'Submitted to GovPortal (Simulated)',
    detail: 'Reference: SYN-REF-2026-8841 (Synthetic)',
    badge: 'VERIFIED RECEIPT',
  },
];
