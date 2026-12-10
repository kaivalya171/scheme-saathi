import { SchemeCardData } from './types';

export const SCHEMES_SHORTLIST: SchemeCardData[] = [
  {
    id: 'vidya-setu',
    name: 'Vidya Setu Girls College Grant (DEMO)',
    benefitAmount: '₹18,000 / year (Synthetic)',
    outcome: 'ELIGIBLE',
    statusLine: 'Appears to meet published criteria',
    summary:
      'Annual college tuition & books grant for daughters of small/marginal farmers entering first-year undergraduate study in Rajasthan.',
    ruleSummary:
      'Location = Jaipur (Rajasthan) AND Dependent = Daughter entering college AND Annual household income (₹1,20,000 synthetic) ≤ ₹2,50,000 cap (synthetic).',
    whatWouldChangeThis:
      'Requires valid college admission receipt and non-expired income certificate at submission.',
    provenance: {
      sourceLabel: 'Higher Ed Dept. Circular (DEMO)',
      authorityRank: 2,
      authorityName: 'Dept. Circular',
      effectiveDate: '10 Jul 2025 (synthetic)',
      clauseId: 'DEMO-VS-1.4',
    },
    decidedBy: 'RULE',
  },
  {
    id: 'kisan-support',
    name: 'Kisan Support Scheme (DEMO)',
    benefitAmount: '₹6,000 / year (Synthetic)',
    outcome: 'NOT_CURRENTLY_MATCHED',
    statusLine: 'Does not currently match published criteria',
    summary:
      'Direct seasonal input assistance for small landholder households below the updated income threshold.',
    ruleSummary:
      'Verified annual household income ₹1,20,000 (synthetic) exceeds updated circular ceiling of ₹1,00,000 (synthetic).',
    whatWouldChangeThis:
      'A new income certificate issued by Tehsildar / e-Mitra showing verified annual household income ≤ ₹1,00,000 (Synthetic) would change this.',
    provenance: {
      sourceLabel: 'Dept. Circular (DEMO)',
      authorityRank: 2,
      authorityName: 'Dept. Circular',
      effectiveDate: '15 Jun 2025 (synthetic)',
      clauseId: 'DEMO-KS-2.1',
    },
    decidedBy: 'RULE',
  },
  {
    id: 'krishi-sinchai',
    name: 'Krishi Sinchai Input Aid (DEMO)',
    benefitAmount: '₹9,500 / season (Synthetic)',
    outcome: 'NEEDS_INFO',
    statusLine: 'More verifiable information required',
    summary:
      'Micro-irrigation & seed kit subsidy for marginal farmers owning ≤ 2.0 hectares (synthetic) in semi-arid blocks.',
    ruleSummary:
      'Farmer occupation & Jaipur district confirmed, but verified cultivable land area (hectares) is missing from case record.',
    whatWouldChangeThis:
      'Fetching or uploading a current Khatauni / Jamabandi land record confirming holding ≤ 2.0 hectares (Synthetic) lets the rule engine evaluate this.',
    provenance: {
      sourceLabel: 'State Gazette Notification (DEMO)',
      authorityRank: 1,
      authorityName: 'Gazette',
      effectiveDate: '01 Apr 2025 (synthetic)',
      clauseId: 'DEMO-KI-3.2',
    },
    decidedBy: 'RULE',
  },
  {
    id: 'gramin-hostel',
    name: 'Gramin Hostel & Books Stipend (DEMO)',
    benefitAmount: '₹12,000 / year (Synthetic)',
    outcome: 'SOURCE_CONFLICT',
    statusLine: 'Held for human review — unresolved source conflict',
    summary:
      'Hostel & commute stipend for rural undergraduate students attending district headquarters colleges.',
    ruleSummary:
      'Two documents of undocumented relative precedence disagree on whether Jaipur Tehsil rural-fringe wards qualify in FY 2025–26.',
    whatWouldChangeThis:
      'Escalated to e-Mitra / District Welfare Officer to confirm controlling notification before re-running the deterministic rule.',
    provenance: {
      sourceLabel: 'District Addendum vs Bulletin (DEMO)',
      authorityRank: 2,
      authorityName: 'Dept. Circular',
      effectiveDate: 'Undocumented precedence (synthetic)',
      clauseId: 'DEMO-GH-4.0',
    },
    decidedBy: 'HUMAN',
  },
];

export const CONFLICT_COMPARISON = {
  schemeName: 'Kisan Support Scheme (DEMO)',
  clauseId: 'DEMO-KS-2.1',
  brochure: {
    title: 'Kisan Support Scheme Citizen Brochure (DEMO)',
    authorityName: 'Brochure' as const,
    rank: 3,
    effectiveDate: '12 Apr 2024 (synthetic)',
    incomeCap: '₹1,50,000 / year (synthetic)',
    resultLabel: 'ELIGIBLE' as const,
    resultNote: 'Appears to meet ₹1,50,000 stale brochure cap',
    excerpt:
      '“Small farming households with annual income up to ₹1,50,000 (Synthetic) qualify for seasonal DBT input support.”',
    sourceRef: 'DOC-BRO-2024-09 (DEMO)',
  },
  circular: {
    title: 'Agriculture Dept. Circular No. 41/2025 (DEMO)',
    authorityName: 'Dept. Circular' as const,
    rank: 2,
    effectiveDate: '15 Jun 2025 (synthetic)',
    incomeCap: '₹1,00,000 / year (synthetic)',
    resultLabel: 'NOT_CURRENTLY_MATCHED' as const,
    resultNote: 'Does not match updated ₹1,00,000 circular cap',
    excerpt:
      '“Superseding earlier outreach booklets, verified annual household income ceiling is revised to ₹1,00,000 (Synthetic) effective 15 Jun 2025.”',
    sourceRef: 'DOC-CIR-2025-41 (DEMO)',
  },
  authorityLadder: [
    {
      rank: 1,
      name: 'Official Gazette Notification',
      weight: 'Highest Authority (Rank 1)',
      status: 'No Gazette override present',
    },
    {
      rank: 2,
      name: 'Department Circular',
      weight: 'Authoritative Policy (Rank 2)',
      status: 'Controls here · Effective 15 Jun 2025',
    },
    {
      rank: 3,
      name: 'Information Brochure / Poster',
      weight: 'Informational Only (Rank 3)',
      status: 'Superseded · Effective 12 Apr 2024',
    },
  ],
  escalateConflict: {
    docA: 'District Welfare Addendum #19 (DEMO) — Rank 2 · 02 Aug 2025',
    docB: 'State Nodal Clarificatory Memo #12 (DEMO) — Rank 2 · 02 Aug 2025',
    reason:
      'Same authority rank (Rank 2), identical effective date, contradictory ward-boundary inclusion for Gramin Hostel & Books Stipend (DEMO).',
    resolution:
      'Blocked from automated decision. Routed to District Officer / e-Mitra Supervisor with full citation diff.',
  },
};
