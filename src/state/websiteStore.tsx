import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  ActorType,
  CitizenProfile,
  DEFAULT_CITIZEN_PROFILE,
  DEMO_SCHEMES_CATALOG,
  EvaluatedSchemeResult,
  Language,
  OutcomeStatus,
  PERSONA_PRESETS,
  PersonaPresetId,
  UtteranceParseResult,
  evaluateAllSchemes,
  formatINR,
  parseCitizenUtterance,
  sha256Hex,
  sha256HexSync,
} from '../engine/eligibilityEngine';

export const WEBSITE_STORAGE_KEY = 'scheme_saathi_v1';
export const AUDIT_GENESIS_HASH = `0x${'0'.repeat(64)}`;
export const PORTAL_MAX_FILE_BYTES = 2 * 1024 * 1024; // 2 MB portal limit

export type WebsiteDocStatus =
  | 'verified'
  | 'expired'
  | 'compressed'
  | 'mismatch'
  | 'fallback'
  | 'pending';

export interface WebsiteDocument {
  id: string;
  name: Record<Language, string>;
  docType: 'income' | 'admission' | 'ration' | 'aadhaar' | 'land' | 'other';
  source: 'DigiLocker (Simulated)' | 'Device Upload (Simulated)' | 'e-Mitra Counter';
  status: WebsiteDocStatus;
  fileName: string;
  fileSizeBytes: number;
  compressedFromBytes?: number;
  needsCompression?: boolean;
  ocrConfidence: number;
  ocrExtractedText: string;
  issuedDate?: string;
  expiryDate?: string;
  alertTitle?: string;
  alertDetail?: string;
  actionStep?: string;
}

export type ApplicationStatus = 'Submitted' | 'In process' | 'Ready';

export type WebsiteNotificationKind = 'expiry' | 'deadline' | 'status' | 'missing_doc';
export type WebsiteTabId = 'finder' | 'documents' | 'applications' | 'circulars' | 'operator';

export interface WebsiteNotification {
  id: string;
  title: string;
  message: string;
  kind: WebsiteNotificationKind;
  targetTab: WebsiteTabId;
  timestamp: string;
  read: boolean;
}

export interface ApplicationTimelineEvent {
  id: string;
  time: string;
  state: 'error' | 'retry' | 'success' | 'info';
  title: string;
  detail: string;
  badge: string;
}

export interface SubmittedApplication {
  caseId: string;
  referenceId: string;
  schemeId: string;
  schemeName: string;
  benefitSummary: string;
  clauseId: string;
  ruleOutcome: OutcomeStatus;
  citizenName: string;
  maskedId: string;
  district: string;
  ageCategory: string;
  annualIncome: number | null;
  submittedAt: string;
  status: ApplicationStatus;
  consentToken: string;
  idempotencyKey: string;
  consentMethod: 'tap' | 'voice';
  attachedDocIds: string[];
  verifiedDocIds: string[];
  escalatedToTehsil: boolean;
  escalationNote?: string;
  alerts: { label: string; severity: 'saffron' | 'conflict' | 'info' }[];
  timeline: ApplicationTimelineEvent[];
  deadlineReminder?: string;
}

export interface WebsiteAuditEntry {
  seq: number;
  timestamp: string;
  time: string;
  actor: string;
  actorType: ActorType;
  action: string;
  payloadHash: string;
  prevHash: string;
  tampered?: boolean;
  tamperReason?: string;
  originalActionBeforeTamper?: string;
}

export interface AuditChainVerificationResult {
  valid: boolean;
  checkedCount: number;
  brokenSeq: number | null;
  reason: string | null;
}

export interface SubmitApplicationParams {
  schemeId: string;
  consentMethod: 'tap' | 'voice';
  simulate503Retry?: boolean;
  attachedDocIds?: string[];
}

export interface DigiLockerFetchResult {
  ok: boolean;
  error?: string;
}

interface PersistedWebsiteState {
  version: 1;
  language: Language;
  voiceEnabled: boolean;
  profile: CitizenProfile;
  activePresetId: PersonaPresetId | null;
  lastUtterance: string;
  useStaleBrochure: boolean;
  digilockerOutage: boolean;
  documents: WebsiteDocument[];
  applications: SubmittedApplication[];
  auditLog: WebsiteAuditEntry[];
  readNotificationIds: string[];
}

function nowTimeString(): string {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const ss = String(now.getSeconds()).padStart(2, '0');
  return `${hh}:${mm}:${ss}`;
}

export function canonicalAuditPayload(entry: {
  seq: number;
  timestamp: string;
  actor: string;
  actorType: ActorType;
  action: string;
  prevHash: string;
}): string {
  return `${entry.seq}|${entry.timestamp}|${entry.actor}|${entry.actorType}|${entry.action}|${entry.prevHash}`;
}

function buildInitialDocuments(): WebsiteDocument[] {
  return [
    {
      id: 'doc-income',
      name: {
        hinglish: 'Aay Praman Patra (Income Certificate)',
        hi: 'आय प्रमाण पत्र',
        en: 'Income Certificate (Tehsil)',
      },
      docType: 'income',
      source: 'e-Mitra Counter',
      status: 'expired',
      fileName: 'income_cert_tehsil_2024.pdf',
      fileSizeBytes: 680 * 1024,
      ocrConfidence: 0.88,
      ocrExtractedText: 'Ramesh Kumar · ₹1,20,000/yr · Valid till 31 Mar 2025 (Synthetic)',
      issuedDate: '01 Apr 2024 (Synthetic)',
      expiryDate: '31 Mar 2025 (Synthetic)',
      alertTitle: 'Expired: Valid till 31 Mar 2025 (Synthetic)',
      alertDetail:
        'This scheme requires an income certificate issued within the last 12 months.',
      actionStep: 'Renew Income Certificate at e-Mitra or upload a fresh copy.',
    },
    {
      id: 'doc-admission',
      name: {
        hinglish: 'College Admission Fee Receipt',
        hi: 'कॉलेज प्रवेश शुल्क रसीद',
        en: 'College Admission Fee Receipt',
      },
      docType: 'admission',
      source: 'Device Upload (Simulated)',
      status: 'compressed',
      fileName: 'priya_ba_year1_receipt.pdf',
      fileSizeBytes: Math.round(1.4 * 1024 * 1024),
      compressedFromBytes: Math.round(6.8 * 1024 * 1024),
      needsCompression: false,
      ocrConfidence: 0.94,
      ocrExtractedText: 'Priya Kumari · B.A. Year 1 · Govt. Girls College Jaipur (Synthetic)',
      issuedDate: '12 Jul 2025 (Synthetic)',
      alertTitle: 'Auto-compressed for 2 MB portal limit (6.8 MB → 1.4 MB · Synthetic)',
      alertDetail: 'Legibility verified after 300 DPI grayscale optimization.',
    },
    {
      id: 'doc-ration',
      name: {
        hinglish: 'Jan Aadhaar / Ration Card',
        hi: 'जन आधार / राशन कार्ड',
        en: 'Jan Aadhaar / Ration Card',
      },
      docType: 'ration',
      source: 'DigiLocker (Simulated)',
      status: 'mismatch',
      fileName: 'jan_aadhaar_family_card.pdf',
      fileSizeBytes: 512 * 1024,
      ocrConfidence: 0.92,
      ocrExtractedText: 'Name read: "Ramesh Kr." vs Profile: "Ramesh K." (Synthetic)',
      issuedDate: '15 Jan 2024 (Synthetic)',
      alertTitle: 'Minor spelling difference found',
      alertDetail: 'Initials "Kr." vs "K.". Edit the name text below or confirm at counter.',
    },
    {
      id: 'doc-aadhaar',
      name: {
        hinglish: 'Citizen Aadhaar (Masked e-KYC)',
        hi: 'नागरिक आधार (मास्क्ड)',
        en: 'Citizen Aadhaar (Masked e-KYC)',
      },
      docType: 'aadhaar',
      source: 'DigiLocker (Simulated)',
      status: 'verified',
      fileName: 'masked_aadhaar_ekyc_4471.pdf',
      fileSizeBytes: 340 * 1024,
      ocrConfidence: 0.99,
      ocrExtractedText: 'ID: XXXX-XXXX-4471 · Jaipur Rural · Legible',
      issuedDate: 'Verified e-KYC (Synthetic)',
    },
  ];
}

function buildInitialApplications(): SubmittedApplication[] {
  return [
    {
      caseId: 'SYN-CASE-2026-0419',
      referenceId: 'SYN-REF-2026-8841',
      schemeId: 'vidya-setu',
      schemeName: 'Vidya Setu Girls College Grant (DEMO)',
      benefitSummary: '₹18,000 / year (Synthetic)',
      clauseId: 'DEMO-VS-1.4',
      ruleOutcome: 'ELIGIBLE',
      citizenName: 'Ramesh K.',
      maskedId: 'XXXX-XXXX-4471',
      district: 'Jaipur (Rural), Rajasthan',
      ageCategory: 'Farmer · Daughter UG Year 1',
      annualIncome: 120000,
      submittedAt: 'Today, 10:14',
      status: 'In process',
      consentToken: 'CNS-9914-OK',
      idempotencyKey: 'IDEM-SYN-4471-VS01',
      consentMethod: 'tap',
      attachedDocIds: ['doc-income', 'doc-admission', 'doc-aadhaar'],
      verifiedDocIds: ['doc-aadhaar', 'doc-admission'],
      escalatedToTehsil: false,
      alerts: [
        { label: 'Income Cert EXPIRED', severity: 'saffron' },
        { label: 'PDF Compressed (1.4 MB)', severity: 'info' },
      ],
      deadlineReminder: 'Renew your Tehsil Income Certificate by 30 Jul 2026 for final disbursement.',
      timeline: [
        {
          id: 't1',
          time: '10:14:02',
          state: 'error',
          title: 'Temporary 503 outage: GovPortal (Simulated)',
          detail: 'State scholarship portal timed out after 8 seconds.',
          badge: 'SYSTEM RECOVERY',
        },
        {
          id: 't2',
          time: '10:14:09',
          state: 'retry',
          title: 'Retrying safely with saved request ID (no duplicate)',
          detail: 'Key: IDEM-SYN-4471-VS01 · Consent token: CNS-9914-OK',
          badge: 'SAFE RETRY',
        },
        {
          id: 't3',
          time: '10:14:12',
          state: 'success',
          title: 'Submitted to GovPortal (Simulated)',
          detail: 'Reference: SYN-REF-2026-8841 (Synthetic)',
          badge: 'VERIFIED RECEIPT',
        },
      ],
    },
    {
      caseId: 'SYN-CASE-2026-0420',
      referenceId: 'SYN-REF-2026-8849',
      schemeId: 'indira-mahila-pension',
      schemeName: 'Samman Senior & Widow Social Pension (DEMO)',
      benefitSummary: '₹1,500 / month (Synthetic)',
      clauseId: 'DEMO-SP-5.1',
      ruleOutcome: 'ELIGIBLE',
      citizenName: 'Sunita D.',
      maskedId: 'XXXX-XXXX-8192',
      district: 'Jaipur (Sanganer), Rajasthan',
      ageCategory: 'Widow Pension · Age 58',
      annualIncome: 72000,
      submittedAt: 'Today, 09:46',
      status: 'Submitted',
      consentToken: 'CNS-8192-OK',
      idempotencyKey: 'IDEM-SYN-8192-SP01',
      consentMethod: 'voice',
      attachedDocIds: ['doc-ration', 'doc-aadhaar'],
      verifiedDocIds: ['doc-aadhaar'],
      escalatedToTehsil: false,
      alerts: [{ label: 'Name Mismatch (OCR)', severity: 'conflict' }],
      deadlineReminder: 'e-Mitra counter verification scheduled by 30 Jul 2026.',
      timeline: [
        {
          id: 's1',
          time: '09:46:18',
          state: 'success',
          title: 'Submitted to GovPortal (Simulated)',
          detail: 'Voice Consent CNS-8192-OK · Reference: SYN-REF-2026-8849',
          badge: 'VERIFIED RECEIPT',
        },
      ],
    },
  ];
}

function buildInitialAuditLog(): WebsiteAuditEntry[] {
  const rawEvents: Array<{
    seq: number;
    timestamp: string;
    time: string;
    actor: string;
    actorType: ActorType;
    action: string;
  }> = [
    {
      seq: 1,
      timestamp: '2026-04-10T10:08:11.000Z',
      time: '10:08:11',
      actor: 'Intake Agent',
      actorType: 'LLM',
      action: 'PARSE_HINGLISH_UTTERANCE (Jaipur Rural · Farmer · Daughter UG)',
    },
    {
      seq: 2,
      timestamp: '2026-04-10T10:09:18.000Z',
      time: '10:09:18',
      actor: 'Authority Resolver',
      actorType: 'RULE',
      action: 'CONFLICT_RESOLVED (Circular No. 41/2025 Rank 2 > Brochure Rank 3)',
    },
    {
      seq: 3,
      timestamp: '2026-04-10T10:10:02.000Z',
      time: '10:10:02',
      actor: 'Eligibility Verifier',
      actorType: 'RULE',
      action: 'EVAL_DETERMINISTIC (VS: ELIGIBLE | KS: NOT_CURRENTLY_MATCHED)',
    },
    {
      seq: 4,
      timestamp: '2026-04-10T10:13:19.000Z',
      time: '10:13:19',
      actor: 'Citizen (Ramesh K.)',
      actorType: 'HUMAN',
      action: 'CONSENT_TOKEN_ISSUED (CNS-9914-OK)',
    },
    {
      seq: 5,
      timestamp: '2026-04-10T10:14:12.000Z',
      time: '10:14:12',
      actor: 'Tracking Agent',
      actorType: 'RULE',
      action: 'SUBMIT_SIMULATED_GOVPORTAL (SYN-REF-2026-8841)',
    },
  ];

  const entries: WebsiteAuditEntry[] = [];
  let prevHash = AUDIT_GENESIS_HASH;
  for (const ev of rawEvents) {
    const payloadHash = sha256HexSync(
      canonicalAuditPayload({
        seq: ev.seq,
        timestamp: ev.timestamp,
        actor: ev.actor,
        actorType: ev.actorType,
        action: ev.action,
        prevHash,
      })
    );
    entries.push({
      ...ev,
      prevHash,
      payloadHash,
    });
    prevHash = payloadHash;
  }
  return entries;
}

function getInitialState(): PersistedWebsiteState {
  const fallback: PersistedWebsiteState = {
    version: 1,
    language: 'hinglish',
    voiceEnabled: true,
    profile: DEFAULT_CITIZEN_PROFILE,
    activePresetId: 'farmer-daughter',
    lastUtterance: '',
    useStaleBrochure: false,
    digilockerOutage: false,
    documents: buildInitialDocuments(),
    applications: buildInitialApplications(),
    auditLog: buildInitialAuditLog(),
    readNotificationIds: [],
  };

  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(WEBSITE_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<PersistedWebsiteState>;
    if (parsed.version !== 1 || !parsed.profile || !Array.isArray(parsed.auditLog)) {
      return fallback;
    }
    return {
      ...fallback,
      ...parsed,
      profile: { ...DEFAULT_CITIZEN_PROFILE, ...parsed.profile },
      documents:
        Array.isArray(parsed.documents) && parsed.documents.length > 0
          ? parsed.documents
          : fallback.documents,
      applications: Array.isArray(parsed.applications)
        ? parsed.applications
        : fallback.applications,
      auditLog: parsed.auditLog.length > 0 ? parsed.auditLog : fallback.auditLog,
      readNotificationIds: Array.isArray(parsed.readNotificationIds)
        ? parsed.readNotificationIds
        : [],
    };
  } catch {
    return fallback;
  }
}

interface WebsiteContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  voiceEnabled: boolean;
  setVoiceEnabled: (enabled: boolean) => void;
  speakText: (text: string, lang?: Language) => void;
  profile: CitizenProfile;
  activePresetId: PersonaPresetId | null;
  lastUtterance: string;
  setProfile: (profile: CitizenProfile) => void;
  updateProfile: (patch: Partial<CitizenProfile>, sourceLabel?: string) => void;
  applyPersonaPreset: (presetId: PersonaPresetId) => void;
  applyUtterance: (utterance: string) => UtteranceParseResult;
  useStaleBrochure: boolean;
  setUseStaleBrochure: (val: boolean) => void;
  evaluatedSchemes: EvaluatedSchemeResult[];
  documents: WebsiteDocument[];
  digilockerOutage: boolean;
  setDigilockerOutage: (outage: boolean) => void;
  uploadDocumentFile: (
    docIdOrNull: string | null,
    file: File,
    customTitle?: string
  ) => WebsiteDocument;
  compressDocument: (docId: string) => void;
  updateDocumentOcr: (docId: string, correctedText: string) => void;
  renewExpiredDocument: (docId: string) => void;
  fetchFromDigiLocker: (docId: string) => DigiLockerFetchResult;
  applications: SubmittedApplication[];
  submitApplication: (params: SubmitApplicationParams) => Promise<SubmittedApplication>;
  updateApplicationStatus: (caseId: string, status: ApplicationStatus) => void;
  toggleOperatorDocVerified: (caseId: string, docId: string) => void;
  escalateApplicationToTehsil: (caseId: string, reason: string) => void;
  auditLog: WebsiteAuditEntry[];
  appendAudit: (
    actor: string,
    actorType: ActorType,
    action: string
  ) => Promise<WebsiteAuditEntry>;
  verifyChain: () => Promise<AuditChainVerificationResult>;
  simulateTamperOnRow: (seq?: number) => void;
  restoreChain: () => void;
  notifications: WebsiteNotification[];
  unreadNotificationCount: number;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  resetWebsiteData: () => void;
}

const WebsiteContext = createContext<WebsiteContextValue | null>(null);

export const WebsiteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initialRef = useRef<PersistedWebsiteState | null>(null);
  if (!initialRef.current) {
    initialRef.current = getInitialState();
  }
  const initial = initialRef.current;

  const [language, setLanguageState] = useState<Language>(initial.language);
  const [voiceEnabled, setVoiceEnabledState] = useState<boolean>(initial.voiceEnabled);
  const [profile, setProfileState] = useState<CitizenProfile>(initial.profile);
  const [activePresetId, setActivePresetId] = useState<PersonaPresetId | null>(
    initial.activePresetId
  );
  const [lastUtterance, setLastUtterance] = useState<string>(initial.lastUtterance);
  const [useStaleBrochure, setUseStaleBrochureState] = useState<boolean>(
    initial.useStaleBrochure
  );
  const [digilockerOutage, setDigilockerOutageState] = useState<boolean>(
    initial.digilockerOutage
  );
  const [documents, setDocuments] = useState<WebsiteDocument[]>(initial.documents);
  const [applications, setApplications] = useState<SubmittedApplication[]>(
    initial.applications
  );
  const [auditLog, setAuditLog] = useState<WebsiteAuditEntry[]>(initial.auditLog);
  const [readNotificationIds, setReadNotificationIds] = useState<string[]>(
    initial.readNotificationIds
  );

  // Refs to serialize async SHA-256 audit appends without race conditions
  const auditLatestRef = useRef<WebsiteAuditEntry[]>(initial.auditLog);
  const auditQueueRef = useRef<Promise<unknown>>(Promise.resolve());

  useEffect(() => {
    auditLatestRef.current = auditLog;
  }, [auditLog]);

  // Persist to localStorage on state changes
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const payload: PersistedWebsiteState = {
      version: 1,
      language,
      voiceEnabled,
      profile,
      activePresetId,
      lastUtterance,
      useStaleBrochure,
      digilockerOutage,
      documents,
      applications,
      auditLog,
      readNotificationIds,
    };
    try {
      window.localStorage.setItem(WEBSITE_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors in restricted browsers
    }
  }, [
    language,
    voiceEnabled,
    profile,
    activePresetId,
    lastUtterance,
    useStaleBrochure,
    digilockerOutage,
    documents,
    applications,
    auditLog,
    readNotificationIds,
  ]);

  const evaluatedSchemes = useMemo(
    () => evaluateAllSchemes(profile, useStaleBrochure),
    [profile, useStaleBrochure]
  );

  const appendAudit = useCallback(
    (actor: string, actorType: ActorType, action: string): Promise<WebsiteAuditEntry> => {
      const task = auditQueueRef.current.then(async () => {
        const current = auditLatestRef.current;
        const last = current[current.length - 1];
        const seq = last ? last.seq + 1 : 1;
        const prevHash = last ? last.payloadHash : AUDIT_GENESIS_HASH;
        const timestamp = new Date().toISOString();
        const time = nowTimeString();
        const payloadHash = await sha256Hex(
          canonicalAuditPayload({
            seq,
            timestamp,
            actor,
            actorType,
            action,
            prevHash,
          })
        );
        const entry: WebsiteAuditEntry = {
          seq,
          timestamp,
          time,
          actor,
          actorType,
          action,
          payloadHash,
          prevHash,
        };
        const next = [...current, entry];
        auditLatestRef.current = next;
        setAuditLog(next);
        return entry;
      });
      auditQueueRef.current = task.catch(() => undefined);
      return task;
    },
    []
  );

  const speakText = useCallback(
    (text: string, lang: Language = language) => {
      if (!voiceEnabled || typeof window === 'undefined') return;
      if (!('speechSynthesis' in window)) return;
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = lang === 'hi' ? 'hi-IN' : 'en-IN';
        utter.rate = 0.95;
        window.speechSynthesis.speak(utter);
      } catch {
        // Ignore synthesis restrictions in headless/automated browsers
      }
    },
    [language, voiceEnabled]
  );

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
  }, []);

  const setVoiceEnabled = useCallback((enabled: boolean) => {
    setVoiceEnabledState(enabled);
    if (!enabled && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
  }, []);

  const setProfile = useCallback(
    (next: CitizenProfile) => {
      setProfileState(next);
      setActivePresetId(null);
      void appendAudit('Citizen Profile', 'HUMAN', `PROFILE_REPLACED (${next.name})`);
    },
    [appendAudit]
  );

  const updateProfile = useCallback(
    (patch: Partial<CitizenProfile>, sourceLabel = 'Citizen Profile Form') => {
      setProfileState((prev) => ({ ...prev, ...patch }));
      setActivePresetId(null);
      const changedKeys = Object.keys(patch).join(', ');
      if (changedKeys) {
        const incomeNote =
          patch.annualIncome !== undefined && patch.annualIncome !== null
            ? ` · Income=${formatINR(patch.annualIncome)}`
            : '';
        const landNote =
          patch.landHectares !== undefined && patch.landHectares !== null
            ? ` · Land=${patch.landHectares}ha`
            : '';
        void appendAudit(
          sourceLabel,
          sourceLabel.toLowerCase().includes('intake') ? 'LLM' : 'HUMAN',
          `PROFILE_UPDATED (${changedKeys}${incomeNote}${landNote})`
        );
      }
    },
    [appendAudit]
  );

  const applyPersonaPreset = useCallback(
    (presetId: PersonaPresetId) => {
      const found = PERSONA_PRESETS.find((p) => p.id === presetId);
      if (!found) return;
      setProfileState(found.profile);
      setActivePresetId(presetId);
      void appendAudit(
        'Citizen Session',
        'SYSTEM',
        `PERSONA_PRESET_LOADED (${found.label.en})`
      );
    },
    [appendAudit]
  );

  const applyUtterance = useCallback(
    (utterance: string): UtteranceParseResult => {
      setLastUtterance(utterance);
      const parsed = parseCitizenUtterance(utterance);
      if (Object.keys(parsed.updates).length > 0) {
        setProfileState((prev) => ({ ...prev, ...parsed.updates }));
        setActivePresetId(null);
        void appendAudit(
          'Intake NLP Parser',
          'LLM',
          `UTTERANCE_SLOTS_EXTRACTED (${parsed.detectedSignals.join(' | ') || 'partial'})`
        );
      }
      return parsed;
    },
    [appendAudit]
  );

  const setUseStaleBrochure = useCallback(
    (val: boolean) => {
      setUseStaleBrochureState(val);
      void appendAudit(
        'Authority Resolver',
        'RULE',
        val
          ? 'SIMULATE_STALE_BROCHURE_ON (Rank 3 ₹1,50,000 cap)'
          : 'AUTHORITATIVE_CIRCULAR_RESTORED (Rank 2 ₹1,00,000 cap)'
      );
    },
    [appendAudit]
  );

  const setDigilockerOutage = useCallback(
    (outage: boolean) => {
      setDigilockerOutageState(outage);
      void appendAudit(
        'Document Gateway',
        'SYSTEM',
        `DIGILOCKER_SIMULATED_OUTAGE (${outage ? 'ON' : 'OFF'})`
      );
    },
    [appendAudit]
  );

  const uploadDocumentFile = useCallback(
    (docIdOrNull: string | null, file: File, customTitle?: string): WebsiteDocument => {
      const tooBig = file.size > PORTAL_MAX_FILE_BYTES;
      const sizeMb = (file.size / (1024 * 1024)).toFixed(2);
      let resultingDoc: WebsiteDocument | null = null;

      setDocuments((prev) => {
        if (docIdOrNull && prev.some((d) => d.id === docIdOrNull)) {
          return prev.map((d) => {
            if (d.id !== docIdOrNull) return d;
            resultingDoc = {
              ...d,
              source: 'Device Upload (Simulated)',
              fileName: file.name,
              fileSizeBytes: file.size,
              compressedFromBytes: undefined,
              needsCompression: tooBig,
              status: tooBig ? 'pending' : 'verified',
              ocrConfidence: 0.93,
              ocrExtractedText: `${file.name} · ${sizeMb} MB · Uploaded from device (Simulated OCR)`,
              issuedDate: 'Today (Device Upload)',
              expiryDate: undefined,
              alertTitle: tooBig
                ? `File exceeds 2 MB portal limit (${sizeMb} MB)`
                : undefined,
              alertDetail: tooBig
                ? 'Click "Optimize / Compress PDF" to shrink below 2 MB while keeping 300 DPI legibility.'
                : undefined,
              actionStep: tooBig
                ? 'Run 1-click PDF optimization before submitting.'
                : undefined,
            };
            return resultingDoc;
          });
        }

        const newId = `doc-upload-${Date.now()}`;
        const label = customTitle || file.name.replace(/\.[^.]+$/, '');
        resultingDoc = {
          id: newId,
          name: {
            hinglish: label,
            hi: label,
            en: label,
          },
          docType: 'other',
          source: 'Device Upload (Simulated)',
          status: tooBig ? 'pending' : 'verified',
          fileName: file.name,
          fileSizeBytes: file.size,
          needsCompression: tooBig,
          ocrConfidence: 0.91,
          ocrExtractedText: `${file.name} · ${sizeMb} MB · Uploaded from device`,
          issuedDate: 'Today (Device Upload)',
          alertTitle: tooBig
            ? `File exceeds 2 MB portal limit (${sizeMb} MB)`
            : undefined,
          alertDetail: tooBig
            ? 'Click "Optimize / Compress PDF" to shrink below 2 MB.'
            : undefined,
        };
        return [resultingDoc, ...prev];
      });

      void appendAudit(
        'Document Agent',
        'LLM',
        `DOCUMENT_UPLOADED (${file.name}, ${sizeMb} MB${tooBig ? ', >2MB NEEDS_COMPRESS' : ''})`
      );

      // Fallback if React updater hasn't flushed synchronously
      return (
        resultingDoc ?? {
          id: docIdOrNull ?? `doc-upload-${Date.now()}`,
          name: {
            hinglish: customTitle || file.name,
            hi: customTitle || file.name,
            en: customTitle || file.name,
          },
          docType: 'other',
          source: 'Device Upload (Simulated)',
          status: tooBig ? 'pending' : 'verified',
          fileName: file.name,
          fileSizeBytes: file.size,
          needsCompression: tooBig,
          ocrConfidence: 0.91,
          ocrExtractedText: `${file.name} · ${sizeMb} MB`,
        }
      );
    },
    [appendAudit]
  );

  const compressDocument = useCallback(
    (docId: string) => {
      setDocuments((prev) =>
        prev.map((d) => {
          if (d.id !== docId) return d;
          const origBytes = d.compressedFromBytes ?? d.fileSizeBytes;
          const compressedBytes = Math.min(
            Math.round(1.35 * 1024 * 1024),
            Math.max(380 * 1024, Math.round(origBytes * 0.24))
          );
          const beforeMb = (origBytes / (1024 * 1024)).toFixed(2);
          const afterMb = (compressedBytes / (1024 * 1024)).toFixed(2);
          return {
            ...d,
            fileSizeBytes: compressedBytes,
            compressedFromBytes: origBytes,
            needsCompression: false,
            status: 'compressed',
            alertTitle: `Optimized for portal limit (${beforeMb} MB → ${afterMb} MB)`,
            alertDetail: '300 DPI grayscale legibility verified.',
            actionStep: undefined,
          };
        })
      );
      void appendAudit('Document Agent', 'SYSTEM', `DOCUMENT_COMPRESSED (${docId})`);
    },
    [appendAudit]
  );

  const updateDocumentOcr = useCallback(
    (docId: string, correctedText: string) => {
      setDocuments((prev) =>
        prev.map((d) => {
          if (d.id !== docId) return d;
          return {
            ...d,
            ocrExtractedText: correctedText,
            status: 'verified',
            ocrConfidence: 0.99,
            alertTitle: undefined,
            alertDetail: undefined,
            actionStep: undefined,
          };
        })
      );
      void appendAudit('Citizen Review', 'HUMAN', `OCR_TEXT_CORRECTED (${docId})`);
    },
    [appendAudit]
  );

  const renewExpiredDocument = useCallback(
    (docId: string) => {
      setDocuments((prev) =>
        prev.map((d) => {
          if (d.id !== docId) return d;
          return {
            ...d,
            status: 'verified',
            source: 'e-Mitra Counter',
            issuedDate: 'Today (Simulated e-Mitra Renewal)',
            expiryDate: '31 Mar 2027 (Synthetic)',
            ocrExtractedText: `${profile.name} · ${profile.annualIncome !== null ? formatINR(profile.annualIncome) : '₹90,000'}/yr · Valid till 31 Mar 2027 (Synthetic)`,
            alertTitle: undefined,
            alertDetail: undefined,
            actionStep: undefined,
          };
        })
      );
      void appendAudit('e-Mitra Counter', 'HUMAN', `EXPIRED_CERTIFICATE_RENEWED (${docId})`);
    },
    [appendAudit, profile.annualIncome, profile.name]
  );

  const fetchFromDigiLocker = useCallback(
    (docId: string): DigiLockerFetchResult => {
      if (digilockerOutage) {
        setDocuments((prev) =>
          prev.map((d) =>
            d.id === docId
              ? {
                  ...d,
                  status: 'fallback',
                  alertTitle: 'DigiLocker (Simulated) Temporarily Unavailable',
                  alertDetail:
                    'Gateway unreachable right now. Use Device Upload below as fallback.',
                  actionStep: 'Upload PDF or photo directly from your device.',
                }
              : d
          )
        );
        void appendAudit(
          'Document Gateway',
          'SYSTEM',
          `DIGILOCKER_503_FALLBACK_REQUIRED (${docId})`
        );
        return {
          ok: false,
          error:
            'DigiLocker (Simulated) is currently experiencing a simulated 503 outage. Please upload from device instead.',
        };
      }

      setDocuments((prev) =>
        prev.map((d) =>
          d.id === docId
            ? {
                ...d,
                source: 'DigiLocker (Simulated)',
                status: 'verified',
                ocrConfidence: 0.99,
                issuedDate: 'Fetched Today via DigiLocker (Simulated)',
                expiryDate: d.docType === 'income' ? '31 Mar 2027 (Synthetic)' : d.expiryDate,
                alertTitle: undefined,
                alertDetail: undefined,
                actionStep: undefined,
              }
            : d
        )
      );
      void appendAudit('DigiLocker Gateway', 'SYSTEM', `DIGILOCKER_FETCH_VERIFIED (${docId})`);
      return { ok: true };
    },
    [appendAudit, digilockerOutage]
  );

  const submitApplication = useCallback(
    async ({
      schemeId,
      consentMethod,
      simulate503Retry = true,
      attachedDocIds,
    }: SubmitApplicationParams): Promise<SubmittedApplication> => {
      const scheme =
        evaluatedSchemes.find((s) => s.id === schemeId) ??
        evaluateAllSchemes(profile, useStaleBrochure).find((s) => s.id === schemeId) ??
        evaluateAllSchemes(profile, useStaleBrochure)[0];

      const schemeDef = DEMO_SCHEMES_CATALOG.find((d) => d.id === scheme.id);
      const randNum = Math.floor(1000 + Math.random() * 9000);
      const caseSeq = 421 + applications.length;
      const caseId = `SYN-CASE-2026-0${caseSeq}`;
      const referenceId = `SYN-REF-2026-${randNum}`;
      const consentToken = `CNS-${randNum}-OK`;
      const idempotencyKey = `IDEM-SYN-${randNum}-${scheme.id.slice(0, 4).toUpperCase()}`;
      const docIds =
        attachedDocIds && attachedDocIds.length > 0
          ? attachedDocIds
          : documents.filter((d) => d.status !== 'expired').map((d) => d.id);

      const nowStr = nowTimeString();
      const timeline: ApplicationTimelineEvent[] = [];

      await appendAudit(
        `Citizen (${profile.name})`,
        'HUMAN',
        `CONSENT_TOKEN_ISSUED (${consentToken} via ${consentMethod.toUpperCase()} for ${scheme.name})`
      );

      if (simulate503Retry) {
        timeline.push({
          id: `${caseId}-t1`,
          time: nowStr,
          state: 'error',
          title: 'Temporary 503 outage: GovPortal (Simulated)',
          detail: 'Portal gateway timed out on the first attempt.',
          badge: 'SYSTEM RECOVERY',
        });
        timeline.push({
          id: `${caseId}-t2`,
          time: nowStr,
          state: 'retry',
          title: 'Retrying safely with saved request ID (no duplicate)',
          detail: `Key: ${idempotencyKey} · Consent token: ${consentToken}`,
          badge: 'SAFE RETRY',
        });
        await appendAudit(
          'Tracking Agent',
          'RULE',
          `PORTAL_503_RETRY_IDEMPOTENT (${idempotencyKey})`
        );
      }

      timeline.push({
        id: `${caseId}-t3`,
        time: nowStr,
        state: 'success',
        title: 'Submitted to GovPortal (Simulated)',
        detail: `Reference: ${referenceId} (Synthetic) · Consent: ${consentToken}`,
        badge: 'VERIFIED RECEIPT',
      });

      const docAlerts: SubmittedApplication['alerts'] = [];
      const expiredAttached = documents.some(
        (d) => docIds.includes(d.id) && d.status === 'expired'
      );
      if (expiredAttached) {
        docAlerts.push({ label: 'Expired Doc Attached', severity: 'saffron' });
      }
      if (docAlerts.length === 0) {
        docAlerts.push({ label: 'Consent & Docs Attached', severity: 'info' });
      }

      const newApp: SubmittedApplication = {
        caseId,
        referenceId,
        schemeId: scheme.id,
        schemeName: schemeDef?.name ?? scheme.name,
        benefitSummary: scheme.benefitSummary,
        clauseId: scheme.provenance.clauseId,
        ruleOutcome: scheme.outcome,
        citizenName: profile.name || 'Citizen Applicant',
        maskedId: profile.maskedId || 'XXXX-XXXX-0000',
        district: `${profile.district}, ${profile.state}`,
        ageCategory: `${profile.occupation}${profile.hasDaughterInCollege ? ' · Daughter UG' : ''}`,
        annualIncome: profile.annualIncome,
        submittedAt: `Today, ${nowStr.slice(0, 5)}`,
        status: 'Submitted',
        consentToken,
        idempotencyKey,
        consentMethod,
        attachedDocIds: docIds,
        verifiedDocIds: documents
          .filter((d) => docIds.includes(d.id) && d.status === 'verified')
          .map((d) => d.id),
        escalatedToTehsil: false,
        alerts: docAlerts,
        timeline,
        deadlineReminder:
          'Keep your e-Mitra Counter Slip reference handy for counter verification by 30 Jul 2026.',
      };

      setApplications((prev) => [newApp, ...prev]);

      await appendAudit(
        'Tracking Agent',
        'RULE',
        `SUBMIT_SIMULATED_GOVPORTAL (${referenceId} · ${scheme.provenance.clauseId})`
      );

      return newApp;
    },
    [
      appendAudit,
      applications.length,
      documents,
      evaluatedSchemes,
      profile,
      useStaleBrochure,
    ]
  );

  const updateApplicationStatus = useCallback(
    (caseId: string, status: ApplicationStatus) => {
      const time = nowTimeString();
      setApplications((prev) =>
        prev.map((app) => {
          if (app.caseId !== caseId) return app;
          return {
            ...app,
            status,
            timeline: [
              ...app.timeline,
              {
                id: `${caseId}-${Date.now()}`,
                time,
                state: status === 'Ready' ? 'success' : 'info',
                title: `Counter status updated to "${status}"`,
                detail: 'Updated by e-Mitra Operator (Rule verdict remains locked).',
                badge: 'HUMAN CHECKPOINT',
              },
            ],
          };
        })
      );
      void appendAudit(
        'e-Mitra Operator',
        'HUMAN',
        `OPERATOR_STATUS_UPDATED (${caseId} → ${status})`
      );
    },
    [appendAudit]
  );

  const toggleOperatorDocVerified = useCallback(
    (caseId: string, docId: string) => {
      let added = false;
      setApplications((prev) =>
        prev.map((app) => {
          if (app.caseId !== caseId) return app;
          const exists = app.verifiedDocIds.includes(docId);
          added = !exists;
          const nextVerified = exists
            ? app.verifiedDocIds.filter((id) => id !== docId)
            : [...app.verifiedDocIds, docId];
          return {
            ...app,
            verifiedDocIds: nextVerified,
          };
        })
      );
      void appendAudit(
        'e-Mitra Operator',
        'HUMAN',
        `OPERATOR_DOC_${added ? 'VERIFIED' : 'UNCHECKED'} (${caseId} · ${docId})`
      );
    },
    [appendAudit]
  );

  const escalateApplicationToTehsil = useCallback(
    (caseId: string, reason: string) => {
      const time = nowTimeString();
      setApplications((prev) =>
        prev.map((app) => {
          if (app.caseId !== caseId) return app;
          return {
            ...app,
            escalatedToTehsil: true,
            escalationNote: reason,
            alerts: [
              { label: 'Escalated to Tehsil', severity: 'conflict' },
              ...app.alerts.filter((a) => a.label !== 'Escalated to Tehsil'),
            ],
            timeline: [
              ...app.timeline,
              {
                id: `${caseId}-esc-${Date.now()}`,
                time,
                state: 'info',
                title: 'Escalated to Tehsil / District Welfare Counter',
                detail: reason,
                badge: 'HUMAN ESCALATION',
              },
            ],
          };
        })
      );
      void appendAudit(
        'e-Mitra Operator',
        'HUMAN',
        `ESCALATED_TO_TEHSIL (${caseId}: ${reason})`
      );
    },
    [appendAudit]
  );

  const verifyChain = useCallback(async (): Promise<AuditChainVerificationResult> => {
    await auditQueueRef.current;
    const entries = auditLatestRef.current;
    let expectedPrev = AUDIT_GENESIS_HASH;

    for (let i = 0; i < entries.length; i++) {
      const entry = entries[i];
      if (entry.prevHash !== expectedPrev) {
        return {
          valid: false,
          checkedCount: i + 1,
          brokenSeq: entry.seq,
          reason: `Row #${entry.seq} prevHash mismatch (chain link broken).`,
        };
      }
      const recomputed = await sha256Hex(
        canonicalAuditPayload({
          seq: entry.seq,
          timestamp: entry.timestamp,
          actor: entry.actor,
          actorType: entry.actorType,
          action: entry.action,
          prevHash: entry.prevHash,
        })
      );
      if (recomputed !== entry.payloadHash) {
        return {
          valid: false,
          checkedCount: i + 1,
          brokenSeq: entry.seq,
          reason: `Row #${entry.seq} SHA-256 digest mismatch: action record was altered without re-signing.`,
        };
      }
      expectedPrev = entry.payloadHash;
    }

    return {
      valid: true,
      checkedCount: entries.length,
      brokenSeq: null,
      reason: null,
    };
  }, []);

  const simulateTamperOnRow = useCallback((seq?: number) => {
    setAuditLog((prev) => {
      if (prev.length === 0) return prev;
      const targetIndex =
        seq !== undefined
          ? prev.findIndex((e) => e.seq === seq)
          : Math.min(2, prev.length - 1);
      const idx = targetIndex >= 0 ? targetIndex : prev.length - 1;

      const next = prev.map((entry, i) => {
        if (i !== idx) return entry;
        if (entry.tampered) return entry;
        return {
          ...entry,
          originalActionBeforeTamper: entry.action,
          action: `${entry.action} [TAMPERED: manual ELIGIBLE override injected]`,
          tampered: true,
          tamperReason:
            'Simulated unauthorized edit to audit action without updating SHA-256 chain.',
        };
      });
      auditLatestRef.current = next;
      return next;
    });
  }, []);

  const restoreChain = useCallback(() => {
    setAuditLog((prev) => {
      const next = prev.map((entry) => {
        if (!entry.tampered) return entry;
        const restoredAction =
          entry.originalActionBeforeTamper ??
          entry.action.replace(/\s*\[TAMPERED:.*?\]$/, '');
        return {
          ...entry,
          action: restoredAction,
          tampered: false,
          tamperReason: undefined,
          originalActionBeforeTamper: undefined,
        };
      });
      auditLatestRef.current = next;
      return next;
    });
  }, []);

  const notifications = useMemo<WebsiteNotification[]>(() => {
    const readSet = new Set(readNotificationIds);
    const list: WebsiteNotification[] = [];

    for (const doc of documents) {
      if (doc.status === 'expired') {
        const id = `notif-doc-expired-${doc.id}`;
        list.push({
          id,
          title: `${doc.name.en} has expired`,
          message: `Renew your ${doc.name.en} at e-Mitra or upload a fresh copy before final submission.`,
          kind: 'expiry',
          targetTab: 'documents',
          timestamp: doc.expiryDate || 'Action needed',
          read: readSet.has(id),
        });
      } else if (doc.needsCompression) {
        const id = `notif-doc-compress-${doc.id}`;
        list.push({
          id,
          title: `Large file needs optimization (${doc.fileName})`,
          message:
            'Your file is over the 2 MB portal limit. Open Documents to shrink it in one click.',
          kind: 'missing_doc',
          targetTab: 'documents',
          timestamp: 'Just now',
          read: readSet.has(id),
        });
      } else if (doc.status === 'mismatch') {
        const id = `notif-doc-mismatch-${doc.id}`;
        list.push({
          id,
          title: `Name spelling check on ${doc.name.en}`,
          message:
            'Minor spelling difference found on your document. Review and confirm the name text.',
          kind: 'missing_doc',
          targetTab: 'documents',
          timestamp: 'Needs review',
          read: readSet.has(id),
        });
      } else if (doc.status === 'fallback') {
        const id = `notif-doc-fallback-${doc.id}`;
        list.push({
          id,
          title: `Upload ${doc.name.en} from your device`,
          message:
            'DigiLocker is temporarily unavailable. Please upload a PDF or photo from your device.',
          kind: 'missing_doc',
          targetTab: 'documents',
          timestamp: 'Action needed',
          read: readSet.has(id),
        });
      }
    }

    for (const app of applications) {
      if (app.status === 'Ready') {
        const id = `notif-app-ready-${app.caseId}`;
        list.push({
          id,
          title: `Ready to collect: ${app.schemeName}`,
          message: `Case ${app.caseId} is marked Ready at the e-Mitra desk. Download or print your counter slip.`,
          kind: 'status',
          targetTab: 'applications',
          timestamp: app.submittedAt,
          read: readSet.has(id),
        });
      } else if (app.deadlineReminder) {
        const id = `notif-app-deadline-${app.caseId}`;
        list.push({
          id,
          title: `Deadline reminder for ${app.caseId}`,
          message: app.deadlineReminder,
          kind: 'deadline',
          targetTab: 'applications',
          timestamp: 'Due 30 Jul 2026',
          read: readSet.has(id),
        });
      }
    }

    if (profile.occupation === 'farmer' && profile.landHectares === null) {
      const id = 'notif-profile-land';
      list.push({
        id,
        title: 'Add land size for Krishi Sinchai Input Aid (DEMO)',
        message:
          'Enter your cultivable land area in hectares to check eligibility for ₹9,500 seasonal aid.',
        kind: 'missing_doc',
        targetTab: 'finder',
        timestamp: 'Profile tip',
        read: readSet.has(id),
      });
    }

    if (profile.annualIncome === null) {
      const id = 'notif-profile-income';
      list.push({
        id,
        title: 'Add annual household income',
        message: 'Enter your annual income in Find Schemes to check all 8 welfare schemes.',
        kind: 'missing_doc',
        targetTab: 'finder',
        timestamp: 'Profile tip',
        read: readSet.has(id),
      });
    }

    return list;
  }, [applications, documents, profile.annualIncome, profile.landHectares, profile.occupation, readNotificationIds]);

  const unreadNotificationCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  const markNotificationRead = useCallback((id: string) => {
    setReadNotificationIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setReadNotificationIds((prev) => {
      const merged = new Set(prev);
      for (const n of notifications) {
        merged.add(n.id);
      }
      return Array.from(merged);
    });
  }, [notifications]);

  const resetWebsiteData = useCallback(() => {
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.removeItem(WEBSITE_STORAGE_KEY);
      } catch {
        // ignore
      }
    }
    const freshDocs = buildInitialDocuments();
    const freshApps = buildInitialApplications();
    const freshAudit = buildInitialAuditLog();
    auditLatestRef.current = freshAudit;

    setLanguageState('hinglish');
    setVoiceEnabledState(true);
    setProfileState(DEFAULT_CITIZEN_PROFILE);
    setActivePresetId('farmer-daughter');
    setLastUtterance('');
    setUseStaleBrochureState(false);
    setDigilockerOutageState(false);
    setDocuments(freshDocs);
    setApplications(freshApps);
    setAuditLog(freshAudit);
    setReadNotificationIds([]);
  }, []);

  const value: WebsiteContextValue = {
    language,
    setLanguage,
    voiceEnabled,
    setVoiceEnabled,
    speakText,
    profile,
    activePresetId,
    lastUtterance,
    setProfile,
    updateProfile,
    applyPersonaPreset,
    applyUtterance,
    useStaleBrochure,
    setUseStaleBrochure,
    evaluatedSchemes,
    documents,
    digilockerOutage,
    setDigilockerOutage,
    uploadDocumentFile,
    compressDocument,
    updateDocumentOcr,
    renewExpiredDocument,
    fetchFromDigiLocker,
    applications,
    submitApplication,
    updateApplicationStatus,
    toggleOperatorDocVerified,
    escalateApplicationToTehsil,
    auditLog,
    appendAudit,
    verifyChain,
    simulateTamperOnRow,
    restoreChain,
    notifications,
    unreadNotificationCount,
    markNotificationRead,
    markAllNotificationsRead,
    resetWebsiteData,
  };

  return <WebsiteContext.Provider value={value}>{children}</WebsiteContext.Provider>;
};

export function useWebsite(): WebsiteContextValue {
  const ctx = useContext(WebsiteContext);
  if (!ctx) {
    throw new Error('useWebsite must be used within a WebsiteProvider');
  }
  return ctx;
}
