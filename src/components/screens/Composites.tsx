import React, { useState } from 'react';
import {
  ArrowLeftRight,
  CheckCircle2,
  FileCheck2,
  Fingerprint,
  KeyRound,
  Lock,
  Mic,
  RefreshCw,
  Send,
  ShieldCheck,
  Store,
} from 'lucide-react';
import { PrototypeRibbon } from '../ui/PrototypeRibbon';
import { PhoneViewport } from '../ui/PhoneFrame';
import { ActorChip, SyntheticChip } from '../ui/Badges';
import { CalloutPin, AnnotationLegend } from '../ui/CalloutPin';
import { CalloutItem } from '../../fixtures/types';
import { CONSENT_FIELDS } from '../../fixtures/citizenFlow';
import { useScenario } from '../../state/scenarioStore';
import { S03aVoiceIntake } from './S03aVoiceIntake';
import { S03bShortlist } from './S03bShortlist';
import { S03dDocuments } from './S03dDocuments';
import { S03eConsent } from './S03eConsent';
import { S05aTracking } from './S05aTracking';
import { S05bOperatorConsole } from './S05bOperatorConsole';

const S03_CALLOUTS: CalloutItem[] = [
  {
    num: 1,
    title: 'Voice Hinglish Slot Extraction',
    caption: 'Captures location, occupation, dependents & income from natural rural speech.',
  },
  {
    num: 2,
    title: 'Mandatory Spoken + Visual Read-Back',
    caption: 'Confirms critical numeric values (₹1,20,000) before deterministic rules run.',
  },
  {
    num: 3,
    title: 'Rules Decide + Why-Not & Provenance',
    caption: 'JSONLogic emits 4 explicit states with Clause IDs and factual counterfactuals.',
  },
  {
    num: 4,
    title: 'Doc Pre-Audit & Re-Plan',
    caption: 'Flags expired certs (e-Mitra Step #1), compresses 6.8 MB PDFs, shields OCR.',
  },
  {
    num: 5,
    title: 'Explicit Citizen Consent Gate',
    caption: 'Zero submission without signed CNS-9914-OK token via tap or voice.',
  },
];

const S08_CALLOUTS: CalloutItem[] = [
  {
    num: 1,
    title: 'Masked CSC / e-Mitra Operator View',
    caption: 'Aadhaar & phone numbers stay masked; rule verdicts remain locked.',
  },
  {
    num: 2,
    title: 'Synchronized Status & Handoff',
    caption: 'Operator counter updates sync live to the citizen tracking stepper & e-Mitra card.',
  },
  {
    num: 3,
    title: 'Idempotent 503 Recovery on Citizen Phone',
    caption: 'Retrying with IDEM-SYN-4471-VS01 prevents duplicate filings on state portals.',
  },
];

const MoveBadge: React.FC<{ num: number; className?: string }> = ({
  num,
  className = '',
}) => (
  <span
    className={`inline-flex items-center justify-center w-9 h-9 rounded-full bg-saffron text-white font-mono text-base font-extrabold shadow-elevated ring-4 ring-white z-20 ${className}`}
  >
    {num}
  </span>
);

const SplitDocsAndConsentPhone: React.FC = () => {
  const { consentGranted, setConsentGranted } = useScenario();

  return (
    <div className="flex-1 flex flex-col h-full bg-canvas text-ink overflow-hidden">
      <PrototypeRibbon compact rightTag="Docs Pre-Audit + Consent" />

      {/* Top Half: Move 4 - Document Pre-Audit & Re-Plan */}
      <div className="bg-primary text-white px-3.5 py-2 shrink-0">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <FileCheck2 className="w-4 h-4 text-amber-300 shrink-0" />
            <span className="font-display font-bold text-[13px]">
              Move 4 · Document Pre-Audit
            </span>
          </div>
          <SyntheticChip label="RE-PLAN + COMPRESS" />
        </div>
      </div>

      <div className="px-3 py-2 space-y-1.5 bg-surface-warm border-b-2 border-border shrink-0">
        <div className="rounded-xl bg-saffron-soft border-2 border-saffron px-2.5 py-1.5 flex items-start gap-2">
          <RefreshCw className="w-3.5 h-3.5 text-saffron-dark shrink-0 mt-0.5" />
          <div>
            <div className="font-mono text-[9.5px] font-bold uppercase text-saffron-dark">
              Re-Plan Triggered · Expired Cert
            </div>
            <div className="text-[11px] font-bold text-ink leading-tight">
              Income Cert expired 31 Mar 2025 → Inserted Step #1: Renew at e-Mitra
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          <div className="rounded-lg bg-white border border-border px-2 py-1.5">
            <div className="font-mono text-[9px] font-bold text-verified uppercase">
              PDF Compressed
            </div>
            <div className="text-[10.5px] font-bold text-ink leading-tight mt-0.5">
              6.8 MB → 1.4 MB (OCR 0.94)
            </div>
          </div>
          <div className="rounded-lg bg-white border border-border px-2 py-1.5">
            <div className="font-mono text-[9px] font-bold text-primary uppercase">
              OCR Diff Flagged
            </div>
            <div className="text-[10.5px] font-bold text-ink leading-tight mt-0.5">
              &ldquo;Ramesh Kr.&rdquo; vs &ldquo;Kumar&rdquo;
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Half: Move 5 - Explicit Consent Gate */}
      <div className="bg-saffron text-white px-3.5 py-2 shrink-0 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-white shrink-0" />
          <span className="font-display font-bold text-[13px]">
            Move 5 · Citizen Consent Gate
          </span>
        </div>
        <span className="px-2 py-0.5 rounded bg-white/20 font-mono text-[9.5px] font-bold">
          HARD GATE
        </span>
      </div>

      <div className="flex-1 px-3 py-2 flex flex-col justify-between gap-2 overflow-hidden">
        <div className="rounded-xl bg-primary-soft border border-primary/25 px-2.5 py-1.5 flex items-center gap-2">
          <Lock className="w-3.5 h-3.5 text-primary shrink-0" />
          <span className="text-[10.5px] font-bold text-primary-dark leading-tight">
            Only Tracking Agent can submit — requires signed token below.
          </span>
        </div>

        <div className="rounded-xl bg-white border border-border px-2.5 py-2 space-y-1 shadow-sm">
          <div className="flex items-center justify-between text-[10.5px]">
            <span className="text-ink-muted font-semibold">Destination</span>
            <span className="font-mono font-bold text-primary flex items-center gap-1">
              <Send className="w-3 h-3" />
              GovPortal (Simulated)
            </span>
          </div>
          <div className="flex items-center justify-between text-[10.5px] border-t border-border/60 pt-1">
            <span className="text-ink-muted font-semibold flex items-center gap-1">
              <KeyRound className="w-3 h-3 text-saffron" />
              Consent Token
            </span>
            <span className="px-1.5 py-0.5 rounded bg-saffron-soft text-saffron-dark font-mono text-[10px] font-bold">
              CNS-9914-OK (Synthetic)
            </span>
          </div>
        </div>

        <div className="rounded-xl bg-white border border-border px-2.5 py-1.5 divide-y divide-border/60">
          {CONSENT_FIELDS.slice(0, 3).map((item) => (
            <div key={item.field} className="py-1 flex items-center justify-between gap-2 text-[10px]">
              <span className="font-semibold text-ink-muted">{item.field}</span>
              <span className="font-bold text-ink truncate">{item.value}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setConsentGranted(true)}
            className="min-h-[44px] px-2 rounded-xl bg-verified text-white font-display font-bold text-[11.5px] flex items-center justify-center gap-1 shadow-sm"
          >
            <Fingerprint className="w-3.5 h-3.5 shrink-0" />
            <span>{consentGranted ? 'Approved' : 'Approve by Tap'}</span>
          </button>
          <button
            type="button"
            onClick={() => setConsentGranted(true)}
            className="min-h-[44px] px-2 rounded-xl bg-primary text-white font-display font-bold text-[11.5px] flex items-center justify-center gap-1 shadow-sm"
          >
            <Mic className="w-3.5 h-3.5 shrink-0" />
            <span>&ldquo;Haan Bhejo&rdquo;</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export const S03Composite: React.FC = () => {
  const [phone3Tab, setPhone3Tab] = useState<'split' | 'docs' | 'consent'>('split');

  return (
    <div className="w-[1920px] h-[1080px] bg-canvas text-ink relative overflow-hidden flex flex-col justify-between select-none">
      <PrototypeRibbon rightTag="S03 · Citizen Experience: The Five Moves" />

      {/* Ambient Warm Gradients */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 86% 18%, rgba(13, 82, 101, 0.10), transparent 45%), radial-gradient(circle at 14% 85%, rgba(217, 107, 8, 0.12), transparent 45%)',
        }}
      />

      {/* Main Content Stage */}
      <div className="relative z-10 flex-1 px-14 py-7 flex items-center justify-between gap-10">
        {/* Left Narrative Column: The Five Moves */}
        <div className="w-[530px] shrink-0 flex flex-col gap-5">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="px-3.5 py-1 rounded-full bg-primary text-white font-mono text-xs font-bold tracking-wider">
                S03 · CITIZEN JOURNEY
              </span>
              <SyntheticChip label="5 MOVES · SYNTHETIC DATA" />
            </div>
            <h1 className="font-display font-extrabold text-[46px] leading-[1.08] text-primary-dark mt-3 tracking-tight">
              Five Moves From Voice to Verified Action
            </h1>
            <p className="text-[18px] leading-relaxed text-ink-muted font-medium mt-2">
              Designed for rural low-literacy citizens on mid-range Android phones — every step verifies before acting.
            </p>
          </div>

          {/* Numbered Five Moves Cards */}
          <div className="space-y-3">
            {[
              {
                num: 1,
                title: 'Voice Intake & Slot Extraction',
                desc: 'Understands Hinglish / Hindi speech with per-slot confidence scores.',
                badge: 'S03a · LLM ASR/NLU',
              },
              {
                num: 2,
                title: 'Mandatory Spoken + Visual Read-Back',
                desc: 'Asks citizen to confirm ₹1,20,000 income before running any rule.',
                badge: 'S03a · Low-Literacy Guard',
              },
              {
                num: 3,
                title: 'Deterministic Rules + Why-Not & Provenance',
                desc: 'JSONLogic emits 4 bounded outcomes with Clause ID & factual counterfactual.',
                badge: 'S03b · No LLM',
              },
              {
                num: 4,
                title: 'Document Pre-Audit & Re-Plan',
                desc: 'Flags expired cert (e-Mitra Step #1), compresses 6.8 MB PDF & shields OCR.',
                badge: 'S03d · Vision/OCR',
              },
              {
                num: 5,
                title: 'Explicit Citizen Consent Gate',
                desc: 'Locks submission behind signed token CNS-9914-OK via tap or voice.',
                badge: 'S03e · Human Point #1',
              },
            ].map((move) => (
              <div
                key={move.num}
                className="bg-white/95 border border-border rounded-2xl px-4 py-3 shadow-card flex items-start gap-3.5"
              >
                <span className="w-8 h-8 rounded-full bg-saffron text-white font-mono font-extrabold text-sm flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                  {move.num}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display font-bold text-[16px] text-ink leading-tight">
                      {move.title}
                    </h2>
                    <span className="font-mono text-[10px] font-bold text-primary bg-primary-soft px-2 py-0.5 rounded shrink-0">
                      {move.badge}
                    </span>
                  </div>
                  <p className="text-[13px] text-ink-muted leading-snug mt-0.5">
                    {move.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Stage: Three Realistic Phone Bezels Side-by-Side */}
        <div className="flex-1 flex items-center justify-center gap-9">
          {/* PHONE 1: S03a Voice Intake (Moves 1 & 2) */}
          <div className="relative flex flex-col items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-primary-dark text-white font-mono text-xs font-bold">
                S03a · Voice Intake &amp; Read-Back
              </span>
            </div>

            <div className="relative p-3 rounded-[44px] bg-[#14232C] shadow-phone border-[3px] border-[#2C4654]">
              <MoveBadge num={1} className="absolute top-28 -left-4" />
              <MoveBadge num={2} className="absolute bottom-36 -left-4" />
              <CalloutPin num={1} className="absolute -top-2 -right-2" />
              <div
                className="rounded-[32px] overflow-hidden bg-canvas border border-black/20"
                style={{ width: '328px', height: '709px' }}
              >
                <div
                  className="origin-top-left"
                  style={{
                    width: '390px',
                    height: '844px',
                    transform: 'scale(0.84)',
                  }}
                >
                  <PhoneViewport>
                    <S03aVoiceIntake />
                  </PhoneViewport>
                </div>
              </div>
            </div>
          </div>

          {/* PHONE 2: S03b Shortlist & Why-Not (Move 3) */}
          <div className="relative flex flex-col items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-primary text-white font-mono text-xs font-bold">
                S03b · Shortlist &amp; Why-Not
              </span>
            </div>

            <div className="relative p-3 rounded-[44px] bg-[#14232C] shadow-phone border-[3px] border-[#2C4654]">
              <MoveBadge num={3} className="absolute top-44 -left-4" />
              <CalloutPin num={3} className="absolute -top-2 -right-2" />
              <div
                className="rounded-[32px] overflow-hidden bg-canvas border border-black/20"
                style={{ width: '328px', height: '709px' }}
              >
                <div
                  className="origin-top-left"
                  style={{
                    width: '390px',
                    height: '844px',
                    transform: 'scale(0.84)',
                  }}
                >
                  <PhoneViewport>
                    <S03bShortlist />
                  </PhoneViewport>
                </div>
              </div>
            </div>
          </div>

          {/* PHONE 3: S03d/e Docs Pre-Audit & Consent Gate (Moves 4 & 5) */}
          <div className="relative flex flex-col items-center gap-3">
            <div className="flex items-center gap-1.5 bg-white border border-border rounded-full p-1 shadow-sm">
              {(
                [
                  { id: 'split', label: 'S03d/e Docs + Consent' },
                  { id: 'docs', label: 'S03d Docs' },
                  { id: 'consent', label: 'S03e Consent' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setPhone3Tab(tab.id)}
                  className={`px-2.5 py-1 rounded-full font-mono text-[11px] font-bold transition-colors ${
                    phone3Tab === tab.id
                      ? 'bg-saffron text-white'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative p-3 rounded-[44px] bg-[#14232C] shadow-phone border-[3px] border-[#2C4654]">
              <MoveBadge num={4} className="absolute top-28 -left-4" />
              <MoveBadge num={5} className="absolute bottom-36 -left-4" />
              <CalloutPin num={5} className="absolute -top-2 -right-2" />
              <div
                className="rounded-[32px] overflow-hidden bg-canvas border border-black/20"
                style={{ width: '328px', height: '709px' }}
              >
                <div
                  className="origin-top-left"
                  style={{
                    width: '390px',
                    height: '844px',
                    transform: 'scale(0.84)',
                  }}
                >
                  <PhoneViewport>
                    {phone3Tab === 'split' && <SplitDocsAndConsentPhone />}
                    {phone3Tab === 'docs' && <S03dDocuments />}
                    {phone3Tab === 'consent' && <S03eConsent />}
                  </PhoneViewport>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Integrity Footer */}
      <footer className="relative z-10 px-14 py-3.5 bg-white/90 border-t border-border flex items-center justify-between text-[13px] font-mono text-ink-muted shrink-0">
        <div className="flex items-center gap-3">
          <span className="font-bold text-primary-dark">Scheme Saathi</span>
          <span>·</span>
          <span>Every outcome cites Clause ID &amp; Effective Date</span>
          <span>·</span>
          <span>No guarantees or fabricated claims</span>
        </div>
        <div className="flex items-center gap-2">
          <ActorChip type="RULE" label="JSONLogic Decides" />
          <ActorChip type="HUMAN" label="Citizen Confirms & Consents" />
        </div>
      </footer>

      <AnnotationLegend items={S03_CALLOUTS} />
    </div>
  );
};

export const S08Composite: React.FC = () => {
  const { operatorStatus, toggles } = useScenario();

  return (
    <div className="w-[1920px] h-[1080px] bg-canvas text-ink relative overflow-hidden flex flex-col justify-between select-none">
      <PrototypeRibbon operatorMasked rightTag="S08 · MVP Citizen ↔ Operator Handoff" />

      {/* Warm Ambient Backdrop */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 20% 20%, rgba(13, 82, 101, 0.11), transparent 45%), radial-gradient(circle at 82% 80%, rgba(217, 107, 8, 0.12), transparent 46%)',
        }}
      />

      {/* Slide Header */}
      <header className="relative z-10 px-14 pt-5 pb-2 flex items-center justify-between gap-8 shrink-0">
        <div>
          <div className="flex items-center gap-3">
            <span className="px-3.5 py-1 rounded-full bg-primary text-white font-mono text-xs font-bold tracking-wider">
              S08 · WORKING MVP COMPOSITE
            </span>
            <SyntheticChip label="LIVE SYNCHRONIZED HANDOFF · SIMULATED" />
          </div>
          <h1 className="font-display font-extrabold text-[36px] leading-tight text-primary-dark mt-1.5">
            Citizen ↔ CSC / e-Mitra Operator Synchronized Handoff
          </h1>
        </div>

        <div className="bg-white border border-border rounded-2xl px-5 py-2.5 shadow-card flex items-center gap-4 shrink-0">
          <Lock className="w-5 h-5 text-saffron shrink-0" />
          <div>
            <div className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-saffron-dark">
              RBAC &amp; Privacy Enforcement
            </div>
            <div className="text-[14px] font-bold text-ink">
              PII Masked (XXXX-XXXX-4471) · Rule Verdicts Locked
            </div>
          </div>
        </div>
      </header>

      {/* Main Side-by-Side Stage */}
      <main className="relative z-10 flex-1 px-14 py-3 flex items-center justify-between gap-6 min-h-0">
        {/* LEFT: Sleek Browser Frame with S05bOperatorConsole */}
        <div className="relative flex flex-col gap-2 shrink-0">
          <div className="flex items-center justify-between px-1">
            <span className="font-mono text-xs font-bold text-primary-dark uppercase tracking-wider">
              Desk View · S05b Operator Console (Simulated)
            </span>
            <span className="font-mono text-xs font-bold text-saffron-dark">
              Human Point #2 · Verifies Docs Only
            </span>
          </div>

          <div className="relative rounded-2xl bg-[#14232C] border-2 border-[#2C4654] shadow-phone overflow-hidden">
            <CalloutPin num={1} className="absolute top-2 right-2" />
            {/* Sleek Browser Chrome */}
            <div className="px-4 py-2 bg-[#1C313D] flex items-center justify-between border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-400" />
                <span className="w-3 h-3 rounded-full bg-amber-400" />
                <span className="w-3 h-3 rounded-full bg-emerald-400" />
                <span className="ml-3 px-3 py-0.5 rounded bg-black/25 font-mono text-[11px] text-cyan-100">
                  https://operator.schemesaathi.demo/csc-jaipur-rural (Simulated)
                </span>
              </div>
              <span className="font-mono text-[11px] text-amber-200 font-semibold">
                Case SYN-CASE-2026-0419
              </span>
            </div>

            {/* Scaled 1440x900 Operator Console */}
            <div
              className="overflow-hidden bg-canvas"
              style={{ width: '1123px', height: '702px' }}
            >
              <div
                className="origin-top-left"
                style={{
                  width: '1440px',
                  height: '900px',
                  transform: 'scale(0.78)',
                }}
              >
                <S05bOperatorConsole />
              </div>
            </div>
          </div>
        </div>

        {/* CENTER: Synchronized Handoff Bridge */}
        <div className="relative flex-1 flex flex-col items-center justify-center gap-4 px-2">
          <CalloutPin num={2} className="mb-1" />
          <div className="w-full bg-white border-2 border-saffron rounded-2xl p-4 shadow-elevated flex flex-col items-center text-center gap-3">
            <div className="w-11 h-11 rounded-full bg-saffron text-white flex items-center justify-center shadow-sm">
              <ArrowLeftRight className="w-5 h-5" />
            </div>
            <div>
              <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-saffron-dark">
                Live State Sync
              </div>
              <div className="font-display font-extrabold text-[17px] text-ink mt-0.5">
                Operator ↔ Citizen
              </div>
            </div>

            <div className="w-full rounded-xl bg-surface-warm border border-border px-3 py-2 text-left space-y-1.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-ink-muted font-semibold">Counter Status</span>
                <span className="px-2 py-0.5 rounded-full bg-primary text-white font-mono text-[10px] font-bold">
                  {operatorStatus}
                </span>
              </div>
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-ink-muted font-semibold">503 Recovery</span>
                <span className="font-mono font-bold text-verified">
                  {toggles.portal503 ? 'Idempotent OK' : 'Direct 200 OK'}
                </span>
              </div>
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-ink-muted font-semibold">Consent Token</span>
                <span className="font-mono font-bold text-saffron-dark">CNS-9914-OK</span>
              </div>
            </div>

            <div className="w-full rounded-xl bg-verified-soft border border-verified/30 px-3 py-2 flex items-center gap-2 text-left">
              <CheckCircle2 className="w-4 h-4 text-verified shrink-0" />
              <span className="text-[11px] font-bold text-verified leading-snug">
                Every status change writes to SHA-256 Audit Chain
              </span>
            </div>

            <div className="w-full rounded-xl bg-saffron-soft border border-saffron/40 px-3 py-2 flex items-center gap-2 text-left">
              <Store className="w-4 h-4 text-saffron-dark shrink-0" />
              <span className="text-[11px] font-bold text-saffron-dark leading-snug">
                e-Mitra Action: Renew expired Income Cert
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT: Realistic Phone Bezel with S05aTracking */}
        <div className="relative flex flex-col items-center gap-2 shrink-0">
          <div className="flex items-center justify-between w-full px-2">
            <span className="font-mono text-xs font-bold text-primary-dark uppercase tracking-wider">
              Citizen Phone · S05a Tracking
            </span>
          </div>

          <div className="relative p-3.5 rounded-[46px] bg-[#14232C] shadow-phone border-[3px] border-[#2C4654]">
            <CalloutPin num={3} className="absolute -top-2 -right-2" />
            <div
              className="rounded-[34px] overflow-hidden bg-canvas border border-black/20"
              style={{ width: '332px', height: '717px' }}
            >
              <div
                className="origin-top-left"
                style={{
                  width: '390px',
                  height: '844px',
                  transform: 'scale(0.85)',
                }}
              >
                <PhoneViewport>
                  <S05aTracking />
                </PhoneViewport>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Footer */}
      <footer className="relative z-10 px-14 py-3 bg-primary-dark text-white flex items-center justify-between text-[13px] font-mono shrink-0 border-t-2 border-saffron">
        <div className="flex items-center gap-3">
          <ShieldCheck className="w-4 h-4 text-amber-300" />
          <span className="font-bold text-amber-200">
            Interactive Demo Tip:
          </span>
          <span className="text-cyan-100">
            Click &ldquo;Submitted / In process / Ready&rdquo; in the Operator Console or press &ldquo;D&rdquo; for Scenario Controls.
          </span>
        </div>
        <span className="text-cyan-200">Scheme Saathi · GENISYS &apos;27 | MNIT Jaipur</span>
      </footer>

      <AnnotationLegend items={S08_CALLOUTS} />
    </div>
  );
};

export default S03Composite;
