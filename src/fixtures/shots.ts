export interface ShotMeta {
  id: string;
  slide: string;
  title: string;
  width: number;
  height: number;
  kind: 'phone' | 'desktop' | 'slide-canvas' | 'diagram';
  caption: string;
}

export const SHOTS_CATALOG: ShotMeta[] = [
  {
    id: 's01-hero',
    slide: 'Slide 01',
    title: 'Title Hero — Scheme Saathi',
    width: 1920,
    height: 1080,
    kind: 'slide-canvas',
    caption:
      'Scheme Saathi: A verified, voice-first welfare caseworker built for Hindi/Hinglish citizens and CSC/e-Mitra operators (GENISYS ’27, PS 02).',
  },
  {
    id: 's03-composite',
    slide: 'Slide 03',
    title: 'Five Moves Composite (3 Phone Bezels)',
    width: 1920,
    height: 1080,
    kind: 'slide-canvas',
    caption:
      'End-to-end citizen journey across five moves: voice intake with read-back, rule-engine shortlist, document pre-audit, and explicit consent.',
  },
  {
    id: 's03a-intake',
    slide: 'Slide 03a',
    title: 'Voice Intake & Read-Back (Phone)',
    width: 390,
    height: 844,
    kind: 'phone',
    caption:
      'Intake Agent (LLM) extracts structured slots from Hinglish speech and reads back ₹1,20,000 (Synthetic) in plain voice + large buttons before proceeding.',
  },
  {
    id: 's03a-intake-slide',
    slide: 'Slide 03a (Slide Canvas)',
    title: 'Voice Intake (Bezel Slide)',
    width: 1920,
    height: 1080,
    kind: 'slide-canvas',
    caption:
      'Voice-first Hinglish intake designed for low-literacy accessibility: 44px+ buttons, audio read-back, and confidence meters.',
  },
  {
    id: 's03b-shortlist',
    slide: 'Slide 03b',
    title: 'Shortlist + Why/Why-Not (Phone)',
    width: 390,
    height: 844,
    kind: 'phone',
    caption:
      'Reviewed JSONLogic rules — never the LLM — assign ELIGIBLE, NOT_CURRENTLY_MATCHED, NEEDS_INFO, or SOURCE_CONFLICT with clause provenance and verifiable counterfactuals.',
  },
  {
    id: 's03b-shortlist-slide',
    slide: 'Slide 03b (Slide Canvas)',
    title: 'Shortlist + Why/Why-Not (Bezel Slide)',
    width: 1920,
    height: 1080,
    kind: 'slide-canvas',
    caption:
      'Every verdict cites its exact clause ID, authority source, effective date, and verifiable "What would change this" criteria.',
  },
  {
    id: 's03c-conflict',
    slide: 'Slide 03c',
    title: 'Conflict & Staleness Resolution',
    width: 1440,
    height: 900,
    kind: 'desktop',
    caption:
      'Authority Ladder (Gazette > Dept. Circular > Brochure) supersedes stale 2024 brochure with June 2025 circular, recomputes eligibility, and escalates undocumented ties to humans.',
  },
  {
    id: 's03d-documents',
    slide: 'Slide 03d',
    title: 'Documents & Pre-Audit (Phone)',
    width: 390,
    height: 844,
    kind: 'phone',
    caption:
      'Document Agent detects expired income certificates (inserting e-Mitra renewal), compresses 6.8 MB PDFs to 1.4 MB, allows OCR correction, and falls back if DigiLocker fails.',
  },
  {
    id: 's03d-documents-slide',
    slide: 'Slide 03d (Slide Canvas)',
    title: 'Documents & Pre-Audit (Bezel Slide)',
    width: 1920,
    height: 1080,
    kind: 'slide-canvas',
    caption:
      'Pre-submission document audit prevents portal rejections by catching expired certificates, oversized scans, and OCR mismatches early.',
  },
  {
    id: 's03e-consent',
    slide: 'Slide 03e',
    title: 'Explicit Consent Receipt Gate (Phone)',
    width: 390,
    height: 844,
    kind: 'phone',
    caption:
      'Hard Consent Gate displays destination, shared fields, and provenance; only the deterministic Tracking Agent can submit, and only with a signed consent token.',
  },
  {
    id: 's03e-consent-slide',
    slide: 'Slide 03e (Slide Canvas)',
    title: 'Explicit Consent Gate (Bezel Slide)',
    width: 1920,
    height: 1080,
    kind: 'slide-canvas',
    caption:
      'Citizens approve exact fields by tap or voice ("Haan Bhejo") before any payload crosses the Tracking Agent gate.',
  },
  {
    id: 's04-architecture',
    slide: 'Slide 04',
    title: 'System Architecture Diagram (SVG)',
    width: 1920,
    height: 1080,
    kind: 'diagram',
    caption:
      'LangGraph Orchestrator coordinates 5 specialized agents, separating LLM extraction/explanation from deterministic JSONLogic rules, 3 saffron human checkpoints, and simulated portals.',
  },
  {
    id: 's05-workflow',
    slide: 'Slide 05',
    title: 'Agentic Re-Plan Workflow (SVG)',
    width: 1920,
    height: 1080,
    kind: 'diagram',
    caption:
      'Observe-Plan-Verify-Replan loop handles source conflicts, missing fields, expired certificates, DigiLocker outages, and 503 retries without dropping citizen state.',
  },
  {
    id: 's05a-tracking',
    slide: 'Slide 05a',
    title: 'Submit, 503 Retry & Track (Phone)',
    width: 390,
    height: 844,
    kind: 'phone',
    caption:
      'Tracking Agent recovers from GovPortal 503 timeout using the same idempotency key (zero duplicates), tracks status to Ready, and prepares an e-Mitra counter fallback.',
  },
  {
    id: 's05a-tracking-slide',
    slide: 'Slide 05a (Slide Canvas)',
    title: '503 Retry & Status Tracking (Bezel Slide)',
    width: 1920,
    height: 1080,
    kind: 'slide-canvas',
    caption:
      'Idempotent 503 retry recovery, deadline alerts, and offline-ready CSC/e-Mitra handoff summary.',
  },
  {
    id: 's05b-operator',
    slide: 'Slide 05b',
    title: 'CSC / e-Mitra Operator Console',
    width: 1440,
    height: 900,
    kind: 'desktop',
    caption:
      'Masked operator workbench displays document queues, pre-audit alerts, counter status controls, and locked JSONLogic verdicts that operators cannot override.',
  },
  {
    id: 's07a-audit-verified',
    slide: 'Slide 07a (Verified)',
    title: 'Hash-Chained Audit Log (Verified)',
    width: 1440,
    height: 900,
    kind: 'desktop',
    caption:
      'Append-only SHA-256 hash chain records every LLM, rule, and human action across 23 verified entries.',
  },
  {
    id: 's07a-audit-tampered',
    slide: 'Slide 07a (Tampered)',
    title: 'Hash-Chained Audit Log (Tampered Row 14)',
    width: 1440,
    height: 900,
    kind: 'desktop',
    caption:
      'Tamper-evident verification immediately pinpoints a broken hash link at row 14 when an unauthorized verdict override is injected.',
  },
  {
    id: 's07b-safety',
    slide: 'Slide 07b',
    title: 'Safety Guardrails Summary Board',
    width: 1440,
    height: 900,
    kind: 'desktop',
    caption:
      'Six concrete safety boundaries enforced across the stack: consent gate, no-guarantee phrasing, PDF prompt-injection isolation, PII masking, read-back, and RBAC.',
  },
  {
    id: 's08-composite',
    slide: 'Slide 08',
    title: 'MVP Composite — Citizen + Operator',
    width: 1920,
    height: 1080,
    kind: 'slide-canvas',
    caption:
      'Synchronized citizen mobile experience and masked CSC/e-Mitra operator console operating over one shared case record.',
  },
  {
    id: 's09-eval',
    slide: 'Slide 09',
    title: 'Evaluation Dashboard (Targets)',
    width: 1440,
    height: 900,
    kind: 'desktop',
    caption:
      'Pre-registered target metrics across 30 frozen synthetic cases and 6 adversarial red-team probes — clearly labeled TARGET (not yet measured).',
  },
  {
    id: 's10-filmstrip',
    slide: 'Slide 10',
    title: '3-Minute Demo Filmstrip',
    width: 1920,
    height: 1080,
    kind: 'slide-canvas',
    caption:
      'Six-frame 3-minute walkthrough proving Scheme Saathi verifies rules, recovers from failure, and respects citizen consent.',
  },
  {
    id: 'ps-coverage',
    slide: 'Extra / Appendix',
    title: 'PS 02 Requirement Coverage Matrix',
    width: 1920,
    height: 1080,
    kind: 'slide-canvas',
    caption:
      'Direct traceability matrix mapping every GENISYS ’27 PS 02 requirement to its responsible agent and verified UI screen.',
  },
];
