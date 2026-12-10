export type Language = 'hinglish' | 'hi' | 'en';

export type OutcomeStatus =
  | 'ELIGIBLE'
  | 'NOT_CURRENTLY_MATCHED'
  | 'NEEDS_INFO'
  | 'SOURCE_CONFLICT';

export type ActorType = 'LLM' | 'RULE' | 'HUMAN' | 'SYSTEM';

export interface ScenarioToggles {
  circularFlipped: boolean;
  portal503: boolean;
  certExpired: boolean;
  bigPdf: boolean;
  digilockerFail: boolean;
  tamperedAudit: boolean;
  undocumentedConflict: boolean;
}

export interface ProvenanceInfo {
  sourceLabel: string;
  authorityRank: 1 | 2 | 3; // 1 = Gazette, 2 = Dept Circular, 3 = Brochure
  authorityName: 'Gazette' | 'Dept. Circular' | 'Brochure';
  effectiveDate: string;
  clauseId: string;
}

export interface SchemeCardData {
  id: string;
  name: string;
  benefitAmount: string;
  outcome: OutcomeStatus;
  statusLine: string;
  summary: string;
  ruleSummary: string;
  whatWouldChangeThis: string;
  provenance: ProvenanceInfo;
  decidedBy: 'RULE' | 'HUMAN';
}

export interface ExtractedSlot {
  key: string;
  label: Record<Language, string>;
  value: Record<Language, string>;
  confidence: number | null;
  status: 'captured' | 'pending';
}

export interface DocumentItem {
  id: string;
  name: Record<Language, string>;
  source: 'DigiLocker (Simulated)' | 'Device Upload (Simulated)' | 'e-Mitra Counter';
  status: 'verified' | 'expired' | 'compressed' | 'mismatch' | 'fallback';
  ocrConfidence: number;
  ocrExtractedText: string;
  alertTitle?: string;
  alertDetail?: string;
  actionStep?: string;
  sizeBeforeMb?: number;
  sizeAfterMb?: number;
}

export interface AuditLogEntry {
  seq: number;
  time: string;
  actor: string;
  actorType: ActorType;
  action: string;
  payloadHash: string;
  prevHash: string;
  tampered?: boolean;
  tamperReason?: string;
}

export interface OperatorCaseItem {
  caseId: string;
  citizenName: string;
  maskedId: string;
  location: string;
  ageCategory: string;
  submittedAt: string;
  alerts: { label: string; severity: 'saffron' | 'conflict' | 'info' }[];
  status: 'Submitted' | 'In process' | 'Ready';
}

export interface EvalMetricRow {
  id: string;
  metric: string;
  target: string;
  baseline: string;
  measured: string;
  notes: string;
}

export interface CalloutItem {
  num: number;
  title: string;
  caption: string;
}
