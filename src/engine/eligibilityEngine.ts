import type { ActorType, Language, OutcomeStatus, ProvenanceInfo } from '../fixtures/types';

export type { ActorType, Language, OutcomeStatus, ProvenanceInfo };

export type CitizenOccupation = 'farmer' | 'artisan' | 'student' | 'worker' | 'senior';
export type CitizenCategory = 'General' | 'OBC' | 'SC/ST';

export interface CitizenProfile {
  name: string;
  maskedId: string;
  district: string;
  state: string;
  age: number | null;
  occupation: CitizenOccupation;
  annualIncome: number | null;
  landHectares: number | null;
  hasDaughterInCollege: boolean;
  isWidowOrSenior: boolean;
  category: CitizenCategory;
}

export interface UtteranceParseResult {
  updates: Partial<CitizenProfile>;
  confidenceMap: Partial<Record<keyof CitizenProfile, number>>;
  detectedSignals: string[];
  requiresIncomeReadback: boolean;
}

export interface ConflictDocsInfo {
  brochureCap: number;
  circularCap: number;
  brochureDate: string;
  circularDate: string;
  brochureSourceLabel?: string;
  circularSourceLabel?: string;
  undocumentedTie?: boolean;
}

export interface SchemeEvaluationOutput {
  outcome: OutcomeStatus;
  statusLine: string;
  missingFieldKey?: keyof CitizenProfile;
  missingFieldLabel?: string;
  ruleExplanation: string;
  whatWouldChangeThis: string;
  matchedRulesCount: number;
  totalRulesCount: number;
  decidedBy: 'RULE' | 'HUMAN';
  activeProvenance?: ProvenanceInfo;
  staleBrochureNote?: string;
}

export interface WelfareSchemeDefinition {
  id: string;
  name: string;
  department: string;
  benefitSummary: string;
  categoryTag: string;
  summary: string;
  provenance: ProvenanceInfo;
  requiredDocs: string[];
  conflictDocs?: ConflictDocsInfo;
  evaluate: (profile: CitizenProfile, useStaleBrochure: boolean) => SchemeEvaluationOutput;
}

export interface EvaluatedSchemeResult extends SchemeEvaluationOutput {
  id: string;
  name: string;
  department: string;
  benefitSummary: string;
  categoryTag: string;
  summary: string;
  provenance: ProvenanceInfo;
  requiredDocs: string[];
  conflictDocs?: ConflictDocsInfo;
}

export const DEFAULT_CITIZEN_PROFILE: CitizenProfile = {
  name: 'Ramesh K.',
  maskedId: 'XXXX-XXXX-4471',
  district: 'Jaipur (Rural)',
  state: 'Rajasthan',
  age: 44,
  occupation: 'farmer',
  annualIncome: 120000,
  landHectares: null,
  hasDaughterInCollege: true,
  isWidowOrSenior: false,
  category: 'OBC',
};

export type PersonaPresetId =
  | 'farmer-daughter'
  | 'senior-widow'
  | 'rural-artisan'
  | 'fresh-citizen';

export interface PersonaPreset {
  id: PersonaPresetId;
  label: Record<Language, string>;
  description: Record<Language, string>;
  profile: CitizenProfile;
}

export const PERSONA_PRESETS: PersonaPreset[] = [
  {
    id: 'farmer-daughter',
    label: {
      hinglish: 'Farmer + College Daughter',
      hi: 'किसान + कॉलेज बेटी',
      en: 'Farmer + College Daughter',
    },
    description: {
      hinglish: 'Ramesh K. · Jaipur Rural · ₹1,20,000',
      hi: 'रमेश के. · जयपुर ग्रामीण · ₹1,20,000',
      en: 'Ramesh K. · Jaipur Rural · ₹1,20,000',
    },
    profile: DEFAULT_CITIZEN_PROFILE,
  },
  {
    id: 'senior-widow',
    label: {
      hinglish: 'Senior Widow',
      hi: 'वरिष्ठ विधवा महिला',
      en: 'Senior Widow',
    },
    description: {
      hinglish: 'Sunita D. · Sanganer, Jaipur · ₹72,000',
      hi: 'सुनीता डी. · सांगानेर, जयपुर · ₹72,000',
      en: 'Sunita D. · Sanganer, Jaipur · ₹72,000',
    },
    profile: {
      name: 'Sunita D.',
      maskedId: 'XXXX-XXXX-8192',
      district: 'Jaipur (Sanganer)',
      state: 'Rajasthan',
      age: 58,
      occupation: 'senior',
      annualIncome: 72000,
      landHectares: null,
      hasDaughterInCollege: false,
      isWidowOrSenior: true,
      category: 'OBC',
    },
  },
  {
    id: 'rural-artisan',
    label: {
      hinglish: 'Rural Artisan',
      hi: 'ग्रामीण कारीगर',
      en: 'Rural Artisan',
    },
    description: {
      hinglish: 'Mahesh P. · Chomu, Jaipur · ₹1,10,000',
      hi: 'महेश पी. · चौमू, जयपुर · ₹1,10,000',
      en: 'Mahesh P. · Chomu, Jaipur · ₹1,10,000',
    },
    profile: {
      name: 'Mahesh P.',
      maskedId: 'XXXX-XXXX-3056',
      district: 'Jaipur (Chomu)',
      state: 'Rajasthan',
      age: 39,
      occupation: 'artisan',
      annualIncome: 110000,
      landHectares: null,
      hasDaughterInCollege: false,
      isWidowOrSenior: false,
      category: 'OBC',
    },
  },
  {
    id: 'fresh-citizen',
    label: {
      hinglish: 'Fresh Citizen Form',
      hi: 'नया नागरिक फॉर्म',
      en: 'Fresh Citizen Form',
    },
    description: {
      hinglish: 'Blank slots · Start by voice or typing',
      hi: 'खाली फॉर्म · बोलकर या लिखकर भरें',
      en: 'Blank slots · Start by voice or typing',
    },
    profile: {
      name: 'Citizen Guest',
      maskedId: 'XXXX-XXXX-0000',
      district: 'Jaipur (Rural)',
      state: 'Rajasthan',
      age: null,
      occupation: 'farmer',
      annualIncome: null,
      landHectares: null,
      hasDaughterInCollege: false,
      isWidowOrSenior: false,
      category: 'General',
    },
  },
];

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

function isRajasthanResident(profile: CitizenProfile): boolean {
  const st = profile.state.trim().toLowerCase();
  const dist = profile.district.trim().toLowerCase();
  return (
    st.includes('rajasthan') ||
    st.includes('राजस्थान') ||
    dist.includes('jaipur') ||
    dist.includes('sanganer') ||
    dist.includes('chomu') ||
    dist.includes('bassi') ||
    dist.includes('jodhpur') ||
    dist.includes('udaipur') ||
    dist.includes('kota') ||
    dist.includes('ajmer') ||
    dist.includes('bikaner') ||
    dist.includes('alwar') ||
    dist.includes('sikar')
  );
}

const DISTRICT_PATTERNS: Array<{ pattern: RegExp; district: string; state: string; conf: number }> = [
  { pattern: /(jaipur\s*rural|जयपुर\s*ग्रामीण)/i, district: 'Jaipur (Rural)', state: 'Rajasthan', conf: 0.98 },
  { pattern: /(sanganer|सांगानेर)/i, district: 'Jaipur (Sanganer)', state: 'Rajasthan', conf: 0.96 },
  { pattern: /(chomu|चौमू)/i, district: 'Jaipur (Chomu)', state: 'Rajasthan', conf: 0.96 },
  { pattern: /(bassi|बस्सी)/i, district: 'Jaipur (Bassi)', state: 'Rajasthan', conf: 0.96 },
  { pattern: /(jaipur|जयपुर)/i, district: 'Jaipur (Rural)', state: 'Rajasthan', conf: 0.97 },
  { pattern: /(jodhpur|जोधपुर)/i, district: 'Jodhpur', state: 'Rajasthan', conf: 0.96 },
  { pattern: /(udaipur|उदयपुर)/i, district: 'Udaipur', state: 'Rajasthan', conf: 0.96 },
  { pattern: /(kota|कोटा)/i, district: 'Kota', state: 'Rajasthan', conf: 0.96 },
  { pattern: /(ajmer|अजमेर)/i, district: 'Ajmer', state: 'Rajasthan', conf: 0.96 },
  { pattern: /(bikaner|बीकानेर)/i, district: 'Bikaner', state: 'Rajasthan', conf: 0.95 },
  { pattern: /(alwar|अलवर)/i, district: 'Alwar', state: 'Rajasthan', conf: 0.95 },
  { pattern: /(bharatpur|भरतपुर)/i, district: 'Bharatpur', state: 'Rajasthan', conf: 0.95 },
  { pattern: /(sikar|सीकर)/i, district: 'Sikar', state: 'Rajasthan', conf: 0.95 },
  { pattern: /(nagaur|नागौर)/i, district: 'Nagaur', state: 'Rajasthan', conf: 0.94 },
  { pattern: /(dausa|दौसा)/i, district: 'Dausa', state: 'Rajasthan', conf: 0.94 },
  { pattern: /(tonk|टोंक)/i, district: 'Tonk', state: 'Rajasthan', conf: 0.94 },
];

/**
 * Client-side deterministic NLP/regex slot extractor for Hindi, Hinglish, and English citizen inputs.
 */
export function parseCitizenUtterance(text: string): UtteranceParseResult {
  const raw = text.trim();
  const lower = raw.toLowerCase();
  const updates: Partial<CitizenProfile> = {};
  const confidenceMap: Partial<Record<keyof CitizenProfile, number>> = {};
  const detectedSignals: string[] = [];

  if (!raw) {
    return { updates, confidenceMap, detectedSignals, requiresIncomeReadback: false };
  }

  // 1. District & State
  for (const entry of DISTRICT_PATTERNS) {
    if (entry.pattern.test(raw)) {
      updates.district = entry.district;
      updates.state = entry.state;
      confidenceMap.district = entry.conf;
      confidenceMap.state = 0.98;
      detectedSignals.push(`District: ${entry.district}, ${entry.state}`);
      break;
    }
  }
  if (!updates.state && /(rajasthan|राजस्थान|\brj\b)/i.test(raw)) {
    updates.state = 'Rajasthan';
    confidenceMap.state = 0.95;
    detectedSignals.push('State: Rajasthan');
  }

  // 2. Dependent daughter in college
  const hasDaughterWord = /(beti|daughter|ladki|kanya|पुत्री|बेटी|लड़की|कन्या)/i.test(raw);
  const hasCollegeWord =
    /(college|undergraduate|\bug\b|university|graduation|degree|\bb\.?a\.?\b|\bb\.?sc\.?\b|\bb\.?com\.?\b|padh|padhai|कॉलेज|विश्वविद्यालय|स्नातक|प्रवेश|पढ़)/i.test(
      raw
    );
  if (hasDaughterWord && hasCollegeWord) {
    updates.hasDaughterInCollege = true;
    confidenceMap.hasDaughterInCollege = 0.93;
    detectedSignals.push('Dependent: Daughter in college');
  }

  // 3. Widow / Senior markers
  const hasWidowOrSenior =
    /(widow|vidhwa|vidhva|senior\s*citizen|buzurg|old\s*age|vriddha|vridh|ekal\s*nari|विधवा|बुजुर्ग|वृद्ध|वृद्धा|एकल\s*नारी)/i.test(
      raw
    );
  if (hasWidowOrSenior) {
    updates.isWidowOrSenior = true;
    confidenceMap.isWidowOrSenior = 0.93;
    detectedSignals.push('Status: Widow / Senior citizen');
  }

  // 4. Occupation detection (priority order prevents "beti college" overriding "kisan")
  const isFarmer =
    /(kisan|kisaan|farmer|kheti|krishi|fasal|किसान|खेती|कृषि|फ़सल)/i.test(raw) ||
    /(hectare|bigha|acre|हेक्टेयर|बीघा|एकड़)/i.test(raw);
  const isArtisan =
    /(artisan|karigar|kaarigar|weaver|bunkar|potter|kumhar|carpenter|badhai|blacksmith|lohar|handicraft|craft|silai|tailor|vishwakarma|कारीगर|बुनकर|शिल्पकार|हस्तशिल्प|कुम्हार|बढ़ई|लोहार|सिलाई)/i.test(
      raw
    );
  const isWorker =
    /(worker|mazdoor|majdoor|shramik|daily\s*wage|labour|labor|mnrega|nrega|factory|मज़दूर|मजदूर|श्रमिक|दिहाड़ी|मनरेगा)/i.test(
      raw
    );
  const isSelfStudent =
    !isFarmer &&
    !isArtisan &&
    !isWorker &&
    !hasDaughterWord &&
    /(student|vidyarthi|chhatra|scholarship|padhta|padhti|college|छात्र|छात्रा|विद्यार्थी|छात्रवृत्ति)/i.test(
      raw
    );
  const isSeniorOcc =
    !isFarmer &&
    !isArtisan &&
    !isWorker &&
    !isSelfStudent &&
    (hasWidowOrSenior || /(pension|पेंशन)/i.test(raw));

  if (isFarmer) {
    updates.occupation = 'farmer';
    confidenceMap.occupation = 0.95;
    detectedSignals.push('Occupation: Farmer');
  } else if (isArtisan) {
    updates.occupation = 'artisan';
    confidenceMap.occupation = 0.94;
    detectedSignals.push('Occupation: Artisan');
  } else if (isWorker) {
    updates.occupation = 'worker';
    confidenceMap.occupation = 0.92;
    detectedSignals.push('Occupation: Worker');
  } else if (isSelfStudent) {
    updates.occupation = 'student';
    confidenceMap.occupation = 0.91;
    detectedSignals.push('Occupation: Student');
  } else if (isSeniorOcc) {
    updates.occupation = 'senior';
    confidenceMap.occupation = 0.91;
    detectedSignals.push('Occupation: Senior / Pensioner');
  }

  // 5. Age extraction
  const agePatterns = [
    /(?:age|umra|umar|aayu|आयु|उम्र)\s*(?:is|hai|:|=)?\s*(\d{2})\b/i,
    /\b(\d{2})\s*(?:years?|yrs?|saal|sal|साल|वर्ष)\b/i,
    /\bi\s*am\s*(\d{2})\b/i,
  ];
  for (const re of agePatterns) {
    const m = raw.match(re);
    if (m) {
      const parsedAge = parseInt(m[1], 10);
      if (parsedAge >= 14 && parsedAge <= 110) {
        updates.age = parsedAge;
        confidenceMap.age = 0.92;
        detectedSignals.push(`Age: ${parsedAge} years`);
        if (parsedAge >= 60) {
          updates.isWidowOrSenior = true;
          confidenceMap.isWidowOrSenior = 0.95;
        }
        break;
      }
    }
  }

  // 6. Land size extraction (hectares, bigha, acres)
  const haMatch = raw.match(/(\d+(?:\.\d+)?)\s*(?:hectares?|ha\b|हेक्टेयर)/i);
  const bighaMatch = raw.match(/(\d+(?:\.\d+)?)\s*(?:bigha|bighas|बीघा)/i);
  const acreMatch = raw.match(/(\d+(?:\.\d+)?)\s*(?:acres?|एकड़)/i);
  if (haMatch) {
    const ha = parseFloat(haMatch[1]);
    if (!Number.isNaN(ha) && ha >= 0 && ha <= 100) {
      updates.landHectares = Math.round(ha * 100) / 100;
      confidenceMap.landHectares = 0.93;
      detectedSignals.push(`Land: ${updates.landHectares} ha`);
    }
  } else if (bighaMatch) {
    const bigha = parseFloat(bighaMatch[1]);
    if (!Number.isNaN(bigha) && bigha >= 0 && bigha <= 200) {
      // Approximate Rajasthan bigha conversion (1 bigha ≈ 0.25 ha) for demo screening
      updates.landHectares = Math.round(bigha * 0.25 * 100) / 100;
      confidenceMap.landHectares = 0.84;
      detectedSignals.push(`Land: ${bigha} bigha (~${updates.landHectares} ha)`);
    }
  } else if (acreMatch) {
    const acres = parseFloat(acreMatch[1]);
    if (!Number.isNaN(acres) && acres >= 0 && acres <= 200) {
      updates.landHectares = Math.round(acres * 0.4047 * 100) / 100;
      confidenceMap.landHectares = 0.88;
      detectedSignals.push(`Land: ${acres} acre (~${updates.landHectares} ha)`);
    }
  }

  // 7. Annual Income extraction
  let parsedIncome: number | null = null;
  let incomeConfidence = 0.88;

  const lakhMatch = lower.match(/(\d+(?:\.\d+)?)\s*(?:lakh|lakhs|lac|lacs|लाख|\bl\b)/i);
  const hazarMatch = lower.match(/(\d+(?:\.\d+)?)\s*(?:hazar|hazaar|k\b|हज़ार|हजार)/i);
  const contextNumMatch = raw.match(
    /(?:income|aay|kamai|earning|salary|saalana|annual|rs\.?|inr|₹|आय|कमाई|सालाना)\s*(?:is|hai|of|:|=)?\s*₹?\s*([\d,]{4,9})/i
  );
  const trailingCurrencyMatch = raw.match(
    /([\d,]{4,9})\s*(?:rs\.?|rupees|rupaye|inr|रुपये|रुपए|per\s*year|saalana|yearly|सालाना)/i
  );

  if (lakhMatch) {
    const val = parseFloat(lakhMatch[1]);
    if (!Number.isNaN(val) && val > 0 && val <= 100) {
      parsedIncome = Math.round(val * 100000);
      incomeConfidence = 0.86;
    }
  } else if (hazarMatch) {
    const val = parseFloat(hazarMatch[1]);
    if (!Number.isNaN(val) && val > 0 && val <= 5000) {
      parsedIncome = Math.round(val * 1000);
      incomeConfidence = 0.85;
    }
  } else if (contextNumMatch) {
    const cleaned = Number(contextNumMatch[1].replace(/,/g, ''));
    if (!Number.isNaN(cleaned) && cleaned >= 1000 && cleaned <= 50000000) {
      parsedIncome = cleaned;
      incomeConfidence = 0.91;
    }
  } else if (trailingCurrencyMatch) {
    const cleaned = Number(trailingCurrencyMatch[1].replace(/,/g, ''));
    if (!Number.isNaN(cleaned) && cleaned >= 1000 && cleaned <= 50000000) {
      parsedIncome = cleaned;
      incomeConfidence = 0.9;
    }
  } else {
    // Standalone 5-to-7 digit number (e.g. "85000" or "1,20,000") avoiding years
    const standalone = raw.match(/\b(\d[\d,]{3,8})\b/);
    if (standalone) {
      const cleaned = Number(standalone[1].replace(/,/g, ''));
      const isLikelyYear = cleaned >= 1900 && cleaned <= 2099;
      if (!isLikelyYear && cleaned >= 5000 && cleaned <= 50000000) {
        parsedIncome = cleaned;
        incomeConfidence = 0.82;
      }
    }
  }

  if (parsedIncome !== null) {
    updates.annualIncome = parsedIncome;
    confidenceMap.annualIncome = incomeConfidence;
    detectedSignals.push(`Income: ${formatINR(parsedIncome)} / yr`);
  }

  // 8. Social category
  if (/\b(sc|st|scheduled\s*caste|scheduled\s*tribe)\b|(अनुसूचित\s*जाति|अनुसूचित\s*जनजाति)/i.test(raw)) {
    updates.category = 'SC/ST';
    confidenceMap.category = 0.94;
    detectedSignals.push('Category: SC/ST');
  } else if (/\b(obc|other\s*backward)\b|(अन्य\s*पिछड़ा)/i.test(raw)) {
    updates.category = 'OBC';
    confidenceMap.category = 0.94;
    detectedSignals.push('Category: OBC');
  } else if (/\b(general|samanya)\b|(सामान्य)/i.test(raw)) {
    updates.category = 'General';
    confidenceMap.category = 0.9;
    detectedSignals.push('Category: General');
  }

  return {
    updates,
    confidenceMap,
    detectedSignals,
    requiresIncomeReadback: updates.annualIncome !== undefined,
  };
}

export const DEMO_SCHEMES_CATALOG: WelfareSchemeDefinition[] = [
  {
    id: 'vidya-setu',
    name: 'Vidya Setu Girls College Grant (DEMO)',
    department: 'Higher Education Dept., Rajasthan (Simulated)',
    benefitSummary: '₹18,000 / year (Synthetic)',
    categoryTag: 'Education & Girls',
    summary:
      'Annual college tuition & books grant for daughters of households in Rajasthan entering undergraduate study.',
    provenance: {
      sourceLabel: 'Higher Ed Dept. Circular (DEMO)',
      authorityRank: 2,
      authorityName: 'Dept. Circular',
      effectiveDate: '10 Jul 2025 (synthetic)',
      clauseId: 'DEMO-VS-1.4',
    },
    requiredDocs: [
      'Income Certificate (Tehsil)',
      'College Admission Fee Receipt',
      'Citizen Aadhaar (Masked e-KYC)',
    ],
    evaluate: (profile) => {
      const totalRulesCount = 3;
      const rajasthanOk = isRajasthanResident(profile);
      const daughterOk = profile.hasDaughterInCollege;

      if (!daughterOk) {
        return {
          outcome: 'NOT_CURRENTLY_MATCHED',
          statusLine: 'Does not currently match published criteria',
          ruleExplanation:
            'Clause DEMO-VS-1.4 applies to households with a daughter enrolled in or entering undergraduate college.',
          whatWouldChangeThis:
            'Applies only if household has a daughter enrolled in an eligible Rajasthan college program.',
          matchedRulesCount: rajasthanOk ? 1 : 0,
          totalRulesCount,
          decidedBy: 'RULE',
        };
      }

      if (profile.annualIncome === null) {
        return {
          outcome: 'NEEDS_INFO',
          statusLine: 'More verifiable information required',
          missingFieldKey: 'annualIncome',
          missingFieldLabel: 'Annual Household Income (₹)',
          ruleExplanation:
            'Rajasthan residency and college-going daughter are confirmed, but annual household income is missing.',
          whatWouldChangeThis:
            'Enter or verify annual household income ≤ ₹2,50,000 (Synthetic) to complete rule evaluation.',
          matchedRulesCount: rajasthanOk ? 2 : 1,
          totalRulesCount,
          decidedBy: 'RULE',
        };
      }

      const incomeCap = 250000;
      const incomeOk = profile.annualIncome <= incomeCap;
      const matchedRulesCount = [rajasthanOk, daughterOk, incomeOk].filter(Boolean).length;

      if (rajasthanOk && daughterOk && incomeOk) {
        return {
          outcome: 'ELIGIBLE',
          statusLine: 'Appears to meet published criteria',
          ruleExplanation: `You reside in ${profile.district}, ${profile.state}, have a daughter in college, and your annual income (${formatINR(profile.annualIncome)}) is within the ${formatINR(incomeCap)} limit (Synthetic).`,
          whatWouldChangeThis:
            'Ensure non-expired Income Certificate and College Admission Fee Receipt are attached before final submission.',
          matchedRulesCount,
          totalRulesCount,
          decidedBy: 'RULE',
        };
      }

      return {
        outcome: 'NOT_CURRENTLY_MATCHED',
        statusLine: 'Does not currently match published criteria',
        ruleExplanation: !rajasthanOk
          ? `Resident state (${profile.state}) is outside Rajasthan scheme jurisdiction.`
          : `Annual household income ${formatINR(profile.annualIncome)} exceeds the ${formatINR(incomeCap)} (Synthetic) cap.`,
        whatWouldChangeThis: !rajasthanOk
          ? 'Valid Rajasthan domicile / Jan Aadhaar residence proof would change jurisdiction check.'
          : `A verified Tehsil income certificate showing annual household income ≤ ${formatINR(incomeCap)} (Synthetic) would change this.`,
        matchedRulesCount,
        totalRulesCount,
        decidedBy: 'RULE',
      };
    },
  },
  {
    id: 'kisan-support',
    name: 'Kisan Support Scheme (DEMO)',
    department: 'Agriculture & Farmers Welfare Dept. (Simulated)',
    benefitSummary: '₹6,000 / year (Synthetic)',
    categoryTag: 'Agriculture & DBT',
    summary:
      'Direct seasonal input assistance for small landholder farming households below the authoritative income ceiling.',
    provenance: {
      sourceLabel: 'Agriculture Dept. Circular No. 41/2025 (DEMO)',
      authorityRank: 2,
      authorityName: 'Dept. Circular',
      effectiveDate: '15 Jun 2025 (synthetic)',
      clauseId: 'DEMO-KS-2.1',
    },
    conflictDocs: {
      brochureCap: 150000,
      circularCap: 100000,
      brochureDate: '12 Apr 2024 (synthetic)',
      circularDate: '15 Jun 2025 (synthetic)',
      brochureSourceLabel: 'Kisan Support Citizen Brochure (DEMO)',
      circularSourceLabel: 'Agriculture Dept. Circular No. 41/2025 (DEMO)',
    },
    requiredDocs: [
      'Income Certificate (Tehsil)',
      'Citizen Aadhaar (Masked e-KYC)',
      'Jan Aadhaar / Ration Card',
    ],
    evaluate: (profile, useStaleBrochure) => {
      const totalRulesCount = 3;
      const rajasthanOk = isRajasthanResident(profile);
      const farmerOk = profile.occupation === 'farmer';
      const activeCap = useStaleBrochure ? 150000 : 100000;

      const activeProvenance: ProvenanceInfo = useStaleBrochure
        ? {
            sourceLabel: 'Kisan Support Citizen Brochure (DEMO · STALE)',
            authorityRank: 3,
            authorityName: 'Brochure',
            effectiveDate: '12 Apr 2024 (synthetic)',
            clauseId: 'DEMO-KS-2.1 (BROCHURE)',
          }
        : {
            sourceLabel: 'Agriculture Dept. Circular No. 41/2025 (DEMO)',
            authorityRank: 2,
            authorityName: 'Dept. Circular',
            effectiveDate: '15 Jun 2025 (synthetic)',
            clauseId: 'DEMO-KS-2.1',
          };

      if (!farmerOk) {
        return {
          outcome: 'NOT_CURRENTLY_MATCHED',
          statusLine: 'Does not currently match published criteria',
          ruleExplanation: `Occupation is currently "${profile.occupation}"; Clause DEMO-KS-2.1 requires primary occupation = farmer.`,
          whatWouldChangeThis:
            'Applies only to households with verified agricultural / kisan cultivator occupation.',
          matchedRulesCount: rajasthanOk ? 1 : 0,
          totalRulesCount,
          decidedBy: 'RULE',
          activeProvenance,
        };
      }

      if (profile.annualIncome === null) {
        return {
          outcome: 'NEEDS_INFO',
          statusLine: 'More verifiable information required',
          missingFieldKey: 'annualIncome',
          missingFieldLabel: 'Annual Household Income (₹)',
          ruleExplanation:
            'Farmer occupation confirmed, but verified annual household income is missing to test the ₹1,00,000 circular cap.',
          whatWouldChangeThis:
            'Supply verified annual household income ≤ ₹1,00,000 (Synthetic) under Circular No. 41/2025.',
          matchedRulesCount: rajasthanOk ? 2 : 1,
          totalRulesCount,
          decidedBy: 'RULE',
          activeProvenance,
        };
      }

      const incomeOk = profile.annualIncome <= activeCap;
      const matchedRulesCount = [rajasthanOk, farmerOk, incomeOk].filter(Boolean).length;

      if (rajasthanOk && farmerOk && incomeOk) {
        return {
          outcome: 'ELIGIBLE',
          statusLine: 'Appears to meet published criteria',
          ruleExplanation: useStaleBrochure
            ? `Simulated stale brochure check: your income (${formatINR(profile.annualIncome)}) is within the old ₹1,50,000 brochure limit, which was superseded by Circular No. 41/2025 (₹1,00,000 limit).`
            : `Your primary occupation is farmer and your annual income (${formatINR(profile.annualIncome)}) is within the ₹1,00,000 limit (Synthetic) under Circular No. 41/2025.`,
          whatWouldChangeThis: useStaleBrochure
            ? 'Warning: Controlling Rank-2 Circular enforces a ₹1,00,000 cap. Switch back to Authoritative Circular to verify real eligibility.'
            : 'Attach a valid Tehsil income certificate confirming income ≤ ₹1,00,000 (Synthetic) at submission.',
          matchedRulesCount,
          totalRulesCount,
          decidedBy: 'RULE',
          activeProvenance,
          staleBrochureNote: useStaleBrochure
            ? 'Evaluating against superseded Rank-3 Brochure (₹1,50,000 cap) instead of Rank-2 Circular (₹1,00,000 cap).'
            : undefined,
        };
      }

      return {
        outcome: 'NOT_CURRENTLY_MATCHED',
        statusLine: 'Does not currently match published criteria',
        ruleExplanation: !rajasthanOk
          ? `Resident state (${profile.state}) is outside Rajasthan scheme scope.`
          : `Your annual household income (${formatINR(profile.annualIncome)}, Synthetic) exceeds the updated Circular No. 41/2025 ceiling of ₹1,00,000 (Synthetic), even though the 2024 brochure listed ₹1,50,000.`,
        whatWouldChangeThis:
          'A verified Tehsil / e-Mitra income certificate showing annual household income ≤ ₹1,00,000 (Synthetic) would change this.',
        matchedRulesCount,
        totalRulesCount,
        decidedBy: 'RULE',
        activeProvenance,
      };
    },
  },
  {
    id: 'krishi-sinchai',
    name: 'Krishi Sinchai Input Aid (DEMO)',
    department: 'Watershed & Soil Conservation Dept. (Simulated)',
    benefitSummary: '₹9,500 / season (Synthetic)',
    categoryTag: 'Irrigation & Seeds',
    summary:
      'Micro-irrigation & seed kit subsidy for marginal farmers owning ≤ 2.0 hectares (synthetic) in Rajasthan.',
    provenance: {
      sourceLabel: 'State Gazette Notification (DEMO)',
      authorityRank: 1,
      authorityName: 'Gazette',
      effectiveDate: '01 Apr 2025 (synthetic)',
      clauseId: 'DEMO-KI-3.2',
    },
    requiredDocs: [
      'Land Record (Khatauni / Jamabandi)',
      'Citizen Aadhaar (Masked e-KYC)',
    ],
    evaluate: (profile) => {
      const totalRulesCount = 3;
      const rajasthanOk = isRajasthanResident(profile);
      const farmerOk = profile.occupation === 'farmer';

      if (!farmerOk) {
        return {
          outcome: 'NOT_CURRENTLY_MATCHED',
          statusLine: 'Does not currently match published criteria',
          ruleExplanation: `Occupation is "${profile.occupation}"; Clause DEMO-KI-3.2 applies to cultivating farmers.`,
          whatWouldChangeThis:
            'Applies only to cultivating farmers with Khatauni / Jamabandi land records.',
          matchedRulesCount: rajasthanOk ? 1 : 0,
          totalRulesCount,
          decidedBy: 'RULE',
        };
      }

      if (profile.landHectares === null) {
        return {
          outcome: 'NEEDS_INFO',
          statusLine: 'More verifiable information required',
          missingFieldKey: 'landHectares',
          missingFieldLabel: 'Cultivable Land Area (Hectares)',
          ruleExplanation: `Farmer occupation & ${profile.district} confirmed, but cultivable land area (hectares) is missing from your profile.`,
          whatWouldChangeThis:
            'Enter or upload a Khatauni / Jamabandi land record confirming holding ≤ 2.0 hectares (Synthetic) to complete rule evaluation.',
          matchedRulesCount: rajasthanOk ? 2 : 1,
          totalRulesCount,
          decidedBy: 'RULE',
        };
      }

      const landOk = profile.landHectares > 0 && profile.landHectares <= 2.0;
      const matchedRulesCount = [rajasthanOk, farmerOk, landOk].filter(Boolean).length;

      if (rajasthanOk && farmerOk && landOk) {
        return {
          outcome: 'ELIGIBLE',
          statusLine: 'Appears to meet published criteria',
          ruleExplanation: `Cultivating farmer in ${profile.district} with ${profile.landHectares} ha land, within the 2.0 ha marginal farmer limit (Synthetic, Clause DEMO-KI-3.2).`,
          whatWouldChangeThis:
            'Attach Jamabandi / Khatauni extract matching declared land area before counter verification.',
          matchedRulesCount,
          totalRulesCount,
          decidedBy: 'RULE',
        };
      }

      return {
        outcome: 'NOT_CURRENTLY_MATCHED',
        statusLine: 'Does not currently match published criteria',
        ruleExplanation: `Declared land holding (${profile.landHectares} ha) is outside the 0.01–2.0 ha marginal farmer range.`,
        whatWouldChangeThis:
          'Updated Jamabandi land record showing cultivable share ≤ 2.0 hectares (Synthetic) would change this.',
        matchedRulesCount,
        totalRulesCount,
        decidedBy: 'RULE',
      };
    },
  },
  {
    id: 'gramin-hostel',
    name: 'Gramin Hostel & Books Stipend (DEMO)',
    department: 'Social Justice & Empowerment Dept. (Simulated)',
    benefitSummary: '₹12,000 / year (Synthetic)',
    categoryTag: 'Student & Hostel',
    summary:
      'Hostel & commute stipend for rural undergraduate students attending district headquarters colleges.',
    provenance: {
      sourceLabel: 'District Addendum #19 vs Nodal Memo #12 (DEMO)',
      authorityRank: 2,
      authorityName: 'Dept. Circular',
      effectiveDate: '02 Aug 2025 (Undocumented tie · synthetic)',
      clauseId: 'DEMO-GH-4.0',
    },
    conflictDocs: {
      brochureCap: 250000,
      circularCap: 250000,
      brochureDate: '02 Aug 2025 (synthetic)',
      circularDate: '02 Aug 2025 (synthetic)',
      brochureSourceLabel: 'District Welfare Addendum #19 (DEMO)',
      circularSourceLabel: 'State Nodal Clarificatory Memo #12 (DEMO)',
      undocumentedTie: true,
    },
    requiredDocs: ['College Admission Fee Receipt', 'Jan Aadhaar / Ration Card'],
    evaluate: (profile) => {
      const totalRulesCount = 2;
      const studentNeed = profile.hasDaughterInCollege || profile.occupation === 'student';

      if (!studentNeed) {
        return {
          outcome: 'NOT_CURRENTLY_MATCHED',
          statusLine: 'Does not currently match published criteria',
          ruleExplanation:
            'Requires an enrolled undergraduate student (applicant or dependent daughter in college).',
          whatWouldChangeThis:
            'Applies only when applicant or dependent is enrolled in a district headquarters college.',
          matchedRulesCount: 0,
          totalRulesCount,
          decidedBy: 'RULE',
        };
      }

      return {
        outcome: 'SOURCE_CONFLICT',
        statusLine: 'Held for human review: unresolved source conflict',
        ruleExplanation:
          'Two Rank-2 documents of identical date (02 Aug 2025), District Addendum #19 and State Nodal Memo #12, disagree on whether rural-fringe Jaipur wards qualify. Automated decision paused for review.',
        whatWouldChangeThis:
          'Escalated to e-Mitra Supervisor / District Welfare Officer to confirm controlling notification before re-running the rule.',
        matchedRulesCount: 1,
        totalRulesCount,
        decidedBy: 'HUMAN',
      };
    },
  },
  {
    id: 'indira-mahila-pension',
    name: 'Samman Senior & Widow Social Pension (DEMO)',
    department: 'Social Security Pension Directorate (Simulated)',
    benefitSummary: '₹1,500 / month (Synthetic)',
    categoryTag: 'Social Security & Pension',
    summary:
      'Monthly pension support for senior citizens (60+) and widow applicants below the state income threshold.',
    provenance: {
      sourceLabel: 'State Gazette Pension Rules (DEMO)',
      authorityRank: 1,
      authorityName: 'Gazette',
      effectiveDate: '01 Jan 2025 (synthetic)',
      clauseId: 'DEMO-SP-5.1',
    },
    requiredDocs: [
      'Citizen Aadhaar (Masked e-KYC)',
      'Income Certificate (Tehsil)',
      'Jan Aadhaar / Ration Card',
    ],
    evaluate: (profile) => {
      const totalRulesCount = 3;
      const rajasthanOk = isRajasthanResident(profile);

      if (profile.age === null) {
        return {
          outcome: 'NEEDS_INFO',
          statusLine: 'More verifiable information required',
          missingFieldKey: 'age',
          missingFieldLabel: 'Applicant Age (Years)',
          ruleExplanation:
            'Applicant age is required to verify senior citizen (60+) or adult widow (18+) pension criteria.',
          whatWouldChangeThis:
            'Provide verified age (60+ for senior pension, or 18+ with widow status) to evaluate eligibility.',
          matchedRulesCount: rajasthanOk ? 1 : 0,
          totalRulesCount,
          decidedBy: 'RULE',
        };
      }

      const ageOrStatusOk =
        profile.age >= 60 ||
        (profile.isWidowOrSenior && profile.age >= 18) ||
        (profile.occupation === 'senior' && profile.age >= 55);

      if (!ageOrStatusOk) {
        return {
          outcome: 'NOT_CURRENTLY_MATCHED',
          statusLine: 'Does not currently match published criteria',
          ruleExplanation: `Applicant age (${profile.age}) is below 60 and widow/senior pension status is not indicated.`,
          whatWouldChangeThis:
            'Applies to residents aged 60+ or verified widow/single-woman pension applicants.',
          matchedRulesCount: rajasthanOk ? 1 : 0,
          totalRulesCount,
          decidedBy: 'RULE',
        };
      }

      if (profile.annualIncome === null) {
        return {
          outcome: 'NEEDS_INFO',
          statusLine: 'More verifiable information required',
          missingFieldKey: 'annualIncome',
          missingFieldLabel: 'Annual Household Income (₹)',
          ruleExplanation:
            'Age / senior-widow criterion matched, but annual household income is missing.',
          whatWouldChangeThis:
            'Supply verified annual income ≤ ₹1,50,000 (Synthetic) to complete evaluation.',
          matchedRulesCount: rajasthanOk ? 2 : 1,
          totalRulesCount,
          decidedBy: 'RULE',
        };
      }

      const incomeCap = 150000;
      const incomeOk = profile.annualIncome <= incomeCap;
      const matchedRulesCount = [rajasthanOk, ageOrStatusOk, incomeOk].filter(Boolean).length;

      if (rajasthanOk && ageOrStatusOk && incomeOk) {
        return {
          outcome: 'ELIGIBLE',
          statusLine: 'Appears to meet published criteria',
          ruleExplanation: `Rajasthan resident, age ${profile.age} (${profile.isWidowOrSenior ? 'Widow/Senior status verified' : 'Senior 60+'}), and annual income ${formatINR(profile.annualIncome)} ≤ ₹1,50,000 (Synthetic).`,
          whatWouldChangeThis:
            'Keep Jan Aadhaar e-KYC and annual pension life-verification updated at e-Mitra.',
          matchedRulesCount,
          totalRulesCount,
          decidedBy: 'RULE',
        };
      }

      return {
        outcome: 'NOT_CURRENTLY_MATCHED',
        statusLine: 'Does not currently match published criteria',
        ruleExplanation: `Annual income ${formatINR(profile.annualIncome)} exceeds the ₹1,50,000 (Synthetic) pension ceiling.`,
        whatWouldChangeThis:
          'A Tehsil income certificate showing annual income ≤ ₹1,50,000 (Synthetic) would change this.',
        matchedRulesCount,
        totalRulesCount,
        decidedBy: 'RULE',
      };
    },
  },
  {
    id: 'karigar-auzar-yojana',
    name: 'Karigar Tool-Kit & Craft Grant (DEMO)',
    department: 'MSME & Handicrafts Directorate (Simulated)',
    benefitSummary: '₹15,000 tool-kit grant (Synthetic)',
    categoryTag: 'Artisan & Livelihood',
    summary:
      'Modern tool-kit and micro-enterprise setup grant for traditional rural and semi-urban artisans.',
    provenance: {
      sourceLabel: 'Industries Dept. Circular 18/2025 (DEMO)',
      authorityRank: 2,
      authorityName: 'Dept. Circular',
      effectiveDate: '20 May 2025 (synthetic)',
      clauseId: 'DEMO-KA-6.3',
    },
    conflictDocs: {
      brochureCap: 250000,
      circularCap: 180000,
      brochureDate: '05 Feb 2024 (synthetic)',
      circularDate: '20 May 2025 (synthetic)',
      brochureSourceLabel: 'Karigar Craft Booklet (DEMO)',
      circularSourceLabel: 'Industries Dept. Circular 18/2025 (DEMO)',
    },
    requiredDocs: ['Citizen Aadhaar (Masked e-KYC)', 'Income Certificate (Tehsil)'],
    evaluate: (profile, useStaleBrochure) => {
      const totalRulesCount = 3;
      const artisanOk = profile.occupation === 'artisan';
      const activeCap = useStaleBrochure ? 250000 : 180000;

      if (!artisanOk) {
        return {
          outcome: 'NOT_CURRENTLY_MATCHED',
          statusLine: 'Does not currently match published criteria',
          ruleExplanation: `Occupation is "${profile.occupation}"; Clause DEMO-KA-6.3 is scoped to registered artisans / karigars.`,
          whatWouldChangeThis:
            'Applies to traditional artisans, weavers, potters, carpenters, or craft workers.',
          matchedRulesCount: 0,
          totalRulesCount,
          decidedBy: 'RULE',
        };
      }

      if (profile.age === null) {
        return {
          outcome: 'NEEDS_INFO',
          statusLine: 'More verifiable information required',
          missingFieldKey: 'age',
          missingFieldLabel: 'Applicant Age (Years)',
          ruleExplanation: 'Artisan occupation confirmed, but applicant age (18+) is missing.',
          whatWouldChangeThis: 'Enter applicant age ≥ 18 years to verify adult eligibility.',
          matchedRulesCount: 1,
          totalRulesCount,
          decidedBy: 'RULE',
        };
      }

      if (profile.annualIncome === null) {
        return {
          outcome: 'NEEDS_INFO',
          statusLine: 'More verifiable information required',
          missingFieldKey: 'annualIncome',
          missingFieldLabel: 'Annual Household Income (₹)',
          ruleExplanation:
            'Artisan occupation confirmed, but annual household income is missing.',
          whatWouldChangeThis: `Enter annual income ≤ ${formatINR(activeCap)} (Synthetic) to complete evaluation.`,
          matchedRulesCount: profile.age >= 18 ? 2 : 1,
          totalRulesCount,
          decidedBy: 'RULE',
        };
      }

      const ageOk = profile.age >= 18;
      const incomeOk = profile.annualIncome <= activeCap;
      const matchedRulesCount = [artisanOk, ageOk, incomeOk].filter(Boolean).length;

      if (artisanOk && ageOk && incomeOk) {
        return {
          outcome: 'ELIGIBLE',
          statusLine: 'Appears to meet published criteria',
          ruleExplanation: `Artisan occupation confirmed, age ${profile.age} ≥ 18, and income ${formatINR(profile.annualIncome)} ≤ ${formatINR(activeCap)} (Synthetic).`,
          whatWouldChangeThis:
            'Carry craft sample or artisan verification slip during e-Mitra physical counter check.',
          matchedRulesCount,
          totalRulesCount,
          decidedBy: 'RULE',
        };
      }

      return {
        outcome: 'NOT_CURRENTLY_MATCHED',
        statusLine: 'Does not currently match published criteria',
        ruleExplanation: !ageOk
          ? `Applicant age (${profile.age}) must be 18 or above.`
          : `Income ${formatINR(profile.annualIncome)} exceeds the ${formatINR(activeCap)} (Synthetic) cap.`,
        whatWouldChangeThis:
          'Income below ₹1,80,000 (Circular 18/2025) and age 18+ would change this.',
        matchedRulesCount,
        totalRulesCount,
        decidedBy: 'RULE',
      };
    },
  },
  {
    id: 'shramik-suraksha',
    name: 'Shramik Suraksha & Health Cover (DEMO)',
    department: 'Labour & Employment Dept. (Simulated)',
    benefitSummary: '₹50,000 welfare & accident cover (Synthetic)',
    categoryTag: 'Worker Welfare',
    summary:
      'Social security, tool safety, and hospitalization assistance for unorganized workers and craft labourers.',
    provenance: {
      sourceLabel: 'Labour Welfare Circular 07/2025 (DEMO)',
      authorityRank: 2,
      authorityName: 'Dept. Circular',
      effectiveDate: '12 Mar 2025 (synthetic)',
      clauseId: 'DEMO-SS-7.0',
    },
    requiredDocs: ['Citizen Aadhaar (Masked e-KYC)', 'Jan Aadhaar / Ration Card'],
    evaluate: (profile) => {
      const totalRulesCount = 3;
      const occOk = profile.occupation === 'worker' || profile.occupation === 'artisan';

      if (!occOk) {
        return {
          outcome: 'NOT_CURRENTLY_MATCHED',
          statusLine: 'Does not currently match published criteria',
          ruleExplanation: `Clause DEMO-SS-7.0 covers unorganized wage workers and artisans (current occupation: "${profile.occupation}").`,
          whatWouldChangeThis:
            'Applies to registered unorganized workers, daily-wage labourers, and craft workers.',
          matchedRulesCount: 0,
          totalRulesCount,
          decidedBy: 'RULE',
        };
      }

      if (profile.age === null) {
        return {
          outcome: 'NEEDS_INFO',
          statusLine: 'More verifiable information required',
          missingFieldKey: 'age',
          missingFieldLabel: 'Applicant Age (Years)',
          ruleExplanation: 'Worker/artisan occupation confirmed, but age (18–60 years) is missing.',
          whatWouldChangeThis: 'Provide age between 18 and 60 years to verify worker cover criteria.',
          matchedRulesCount: 1,
          totalRulesCount,
          decidedBy: 'RULE',
        };
      }

      if (profile.annualIncome === null) {
        return {
          outcome: 'NEEDS_INFO',
          statusLine: 'More verifiable information required',
          missingFieldKey: 'annualIncome',
          missingFieldLabel: 'Annual Household Income (₹)',
          ruleExplanation: 'Worker eligibility requires annual income ≤ ₹2,00,000 (Synthetic).',
          whatWouldChangeThis: 'Supply annual income ≤ ₹2,00,000 (Synthetic).',
          matchedRulesCount: profile.age >= 18 && profile.age <= 60 ? 2 : 1,
          totalRulesCount,
          decidedBy: 'RULE',
        };
      }

      const ageOk = profile.age >= 18 && profile.age <= 60;
      const incomeOk = profile.annualIncome <= 200000;
      const matchedRulesCount = [occOk, ageOk, incomeOk].filter(Boolean).length;

      if (occOk && ageOk && incomeOk) {
        return {
          outcome: 'ELIGIBLE',
          statusLine: 'Appears to meet published criteria',
          ruleExplanation: `Occupation = ${profile.occupation}, age ${profile.age} within 18–60, and income ${formatINR(profile.annualIncome)} ≤ ₹2,00,000 (Synthetic).`,
          whatWouldChangeThis: 'Keep Jan Aadhaar and bank seeding active for DBT coverage.',
          matchedRulesCount,
          totalRulesCount,
          decidedBy: 'RULE',
        };
      }

      return {
        outcome: 'NOT_CURRENTLY_MATCHED',
        statusLine: 'Does not currently match published criteria',
        ruleExplanation: !ageOk
          ? `Age ${profile.age} is outside the 18–60 active worker window.`
          : `Income ${formatINR(profile.annualIncome)} exceeds the ₹2,00,000 (Synthetic) ceiling.`,
        whatWouldChangeThis: 'Age 18–60 and verified income ≤ ₹2,00,000 (Synthetic) would change this.',
        matchedRulesCount,
        totalRulesCount,
        decidedBy: 'RULE',
      };
    },
  },
  {
    id: 'yuva-skill-stipend',
    name: 'Yuva Kaushal & Higher-Ed Stipend (DEMO)',
    department: 'Skill Development & Higher Ed Dept. (Simulated)',
    benefitSummary: '₹10,000 / year (Synthetic)',
    categoryTag: 'Youth & Skills',
    summary:
      'Skill certification and books stipend for college/ITI students, tiered by category income ceilings.',
    provenance: {
      sourceLabel: 'Skill Dept. Gazette Notification (DEMO)',
      authorityRank: 1,
      authorityName: 'Gazette',
      effectiveDate: '01 May 2025 (synthetic)',
      clauseId: 'DEMO-YS-8.2',
    },
    requiredDocs: ['College Admission Fee Receipt', 'Citizen Aadhaar (Masked e-KYC)'],
    evaluate: (profile) => {
      const totalRulesCount = 3;
      const rajasthanOk = isRajasthanResident(profile);
      const studyOk = profile.occupation === 'student' || profile.hasDaughterInCollege;

      if (!studyOk) {
        return {
          outcome: 'NOT_CURRENTLY_MATCHED',
          statusLine: 'Does not currently match published criteria',
          ruleExplanation:
            'Clause DEMO-YS-8.2 applies to enrolled students or households with a dependent in college.',
          whatWouldChangeThis:
            'Applies when applicant is a student or has a dependent enrolled in college/ITI.',
          matchedRulesCount: rajasthanOk ? 1 : 0,
          totalRulesCount,
          decidedBy: 'RULE',
        };
      }

      if (profile.annualIncome === null) {
        return {
          outcome: 'NEEDS_INFO',
          statusLine: 'More verifiable information required',
          missingFieldKey: 'annualIncome',
          missingFieldLabel: 'Annual Household Income (₹)',
          ruleExplanation:
            'College/skill enrollment indicated, but annual income is needed to check category ceiling.',
          whatWouldChangeThis:
            'Enter annual household income to check against General/OBC/SC-ST caps.',
          matchedRulesCount: rajasthanOk ? 2 : 1,
          totalRulesCount,
          decidedBy: 'RULE',
        };
      }

      const cap =
        profile.category === 'SC/ST' ? 250000 : profile.category === 'OBC' ? 150000 : 120000;
      const incomeOk = profile.annualIncome <= cap;
      const matchedRulesCount = [rajasthanOk, studyOk, incomeOk].filter(Boolean).length;

      if (rajasthanOk && studyOk && incomeOk) {
        return {
          outcome: 'ELIGIBLE',
          statusLine: 'Appears to meet published criteria',
          ruleExplanation: `${profile.category} household income ${formatINR(profile.annualIncome)} ≤ ${formatINR(cap)} cap (Synthetic) with active college/skill enrollment.`,
          whatWouldChangeThis:
            'Attach current semester college or ITI admission receipt during submission.',
          matchedRulesCount,
          totalRulesCount,
          decidedBy: 'RULE',
        };
      }

      return {
        outcome: 'NOT_CURRENTLY_MATCHED',
        statusLine: 'Does not currently match published criteria',
        ruleExplanation: `Income ${formatINR(profile.annualIncome)} exceeds the ${profile.category} cap of ${formatINR(cap)} (Synthetic).`,
        whatWouldChangeThis: `Verified income ≤ ${formatINR(cap)} (Synthetic) for ${profile.category} category would change this.`,
        matchedRulesCount,
        totalRulesCount,
        decidedBy: 'RULE',
      };
    },
  },
];

export function evaluateAllSchemes(
  profile: CitizenProfile,
  useStaleBrochure = false
): EvaluatedSchemeResult[] {
  return DEMO_SCHEMES_CATALOG.map((scheme) => {
    const result = scheme.evaluate(profile, useStaleBrochure);
    return {
      id: scheme.id,
      name: scheme.name,
      department: scheme.department,
      benefitSummary: scheme.benefitSummary,
      categoryTag: scheme.categoryTag,
      summary: scheme.summary,
      provenance: result.activeProvenance ?? scheme.provenance,
      requiredDocs: scheme.requiredDocs,
      conflictDocs: scheme.conflictDocs,
      ...result,
    };
  });
}

// Pure-JS NIST FIPS 180-4 SHA-256 fallback (identical output to crypto.subtle.digest)
const SHA256_K = new Uint32Array([
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
]);

export function sha256HexSync(payload: string): string {
  const bytes = new TextEncoder().encode(payload);
  const bitLen = bytes.length * 8;
  const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
  const padded = new Uint8Array(paddedLen);
  padded.set(bytes);
  padded[bytes.length] = 0x80;
  const view = new DataView(padded.buffer);
  view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
  view.setUint32(paddedLen - 4, bitLen >>> 0, false);

  let h0 = 0x6a09e667;
  let h1 = 0xbb67ae85;
  let h2 = 0x3c6ef372;
  let h3 = 0xa54ff53a;
  let h4 = 0x510e527f;
  let h5 = 0x9b05688c;
  let h6 = 0x1f83d9ab;
  let h7 = 0x5be0cd19;

  const w = new Uint32Array(64);
  const rotr = (x: number, n: number) => (x >>> n) | (x << (32 - n));

  for (let offset = 0; offset < paddedLen; offset += 64) {
    for (let i = 0; i < 16; i++) {
      w[i] = view.getUint32(offset + i * 4, false);
    }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }

    let a = h0;
    let b = h1;
    let c = h2;
    let d = h3;
    let e = h4;
    let f = h5;
    let g = h6;
    let h = h7;

    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + SHA256_K[i] + w[i]) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;

      h = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }

    h0 = (h0 + a) >>> 0;
    h1 = (h1 + b) >>> 0;
    h2 = (h2 + c) >>> 0;
    h3 = (h3 + d) >>> 0;
    h4 = (h4 + e) >>> 0;
    h5 = (h5 + f) >>> 0;
    h6 = (h6 + g) >>> 0;
    h7 = (h7 + h) >>> 0;
  }

  const hex = [h0, h1, h2, h3, h4, h5, h6, h7]
    .map((v) => v.toString(16).padStart(8, '0'))
    .join('');
  return `0x${hex}`;
}

/**
 * Computes a real SHA-256 digest using Web Crypto API (`crypto.subtle.digest`),
 * with a bit-identical synchronous pure-JS SHA-256 fallback if Web Crypto is unavailable.
 */
export async function sha256Hex(payload: string): Promise<string> {
  try {
    if (typeof globalThis !== 'undefined' && globalThis.crypto?.subtle) {
      const encoded = new TextEncoder().encode(payload);
      const digestBuffer = await globalThis.crypto.subtle.digest('SHA-256', encoded);
      const digestArray = Array.from(new Uint8Array(digestBuffer));
      const hex = digestArray.map((b) => b.toString(16).padStart(2, '0')).join('');
      return `0x${hex}`;
    }
  } catch {
    // Fall through to pure-JS SHA-256 fallback
  }
  return sha256HexSync(payload);
}
