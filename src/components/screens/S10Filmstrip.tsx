import React from 'react';
import {
  Clock,
  CheckCircle2,
  ShieldCheck,
  Mic,
  Scale,
  FileCheck2,
  Send,
  Lock,
} from 'lucide-react';
import { PrototypeRibbon } from '../ui/PrototypeRibbon';
import { PhoneViewport } from '../ui/PhoneFrame';
import { SyntheticChip } from '../ui/Badges';
import { CalloutPin, AnnotationLegend } from '../ui/CalloutPin';
import { CalloutItem } from '../../fixtures/types';
import { S03aVoiceIntake } from './S03aVoiceIntake';
import { S03bShortlist } from './S03bShortlist';
import { S03cConflict } from './S03cConflict';
import { S03dDocuments } from './S03dDocuments';
import { S03eConsent } from './S03eConsent';
import { S05aTracking } from './S05aTracking';
import { S05bOperatorConsole } from './S05bOperatorConsole';
import { S07aAuditChain } from './S07aAuditChain';

const FILMSTRIP_CALLOUTS: CalloutItem[] = [
  {
    num: 1,
    title: 'Frames 1–2 (0:00–1:10)',
    caption: 'Voice Hinglish intake with mandatory read-back feeds deterministic JSONLogic verdicts.',
  },
  {
    num: 2,
    title: 'Frames 3–4 (1:10–2:15)',
    caption: 'Stale brochures lose to newer circulars; expired certs & oversized PDFs trigger re-plan.',
  },
  {
    num: 3,
    title: 'Frames 5–6 (2:15–3:00)',
    caption: 'Consent token gates 503 idempotent retry, masked operator handoff, and SHA-256 chain green.',
  },
];

const ScaledPhone: React.FC<{
  scale: number;
  children: React.ReactNode;
}> = ({ scale, children }) => {
  const width = Math.round(390 * scale);
  const height = Math.round(844 * scale);

  return (
    <div className="p-1.5 rounded-[18px] bg-[#14232C] border border-[#2C4654] shadow-elevated shrink-0">
      <div
        className="rounded-[12px] overflow-hidden bg-canvas relative"
        style={{ width: `${width}px`, height: `${height}px` }}
      >
        <div
          className="origin-top-left pointer-events-none select-none"
          style={{
            width: '390px',
            height: '844px',
            transform: `scale(${scale})`,
          }}
        >
          <PhoneViewport>{children}</PhoneViewport>
        </div>
      </div>
    </div>
  );
};

const ScaledDesktop: React.FC<{
  scale: number;
  label: string;
  children: React.ReactNode;
}> = ({ scale, label, children }) => {
  const width = Math.round(1440 * scale);
  const height = Math.round(900 * scale);

  return (
    <div className="rounded-xl bg-[#14232C] border border-[#2C4654] shadow-elevated overflow-hidden shrink-0">
      <div className="px-2.5 py-1 bg-[#1C313D] flex items-center justify-between border-b border-white/10">
        <div className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-rose-400" />
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
        </div>
        <span className="font-mono text-[9px] text-cyan-100/90 truncate">{label}</span>
      </div>
      <div
        className="overflow-hidden bg-canvas relative"
        style={{ width: `${width}px`, height: `${height}px` }}
      >
        <div
          className="origin-top-left pointer-events-none select-none"
          style={{
            width: '1440px',
            height: '900px',
            transform: `scale(${scale})`,
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
};

export const S10Filmstrip: React.FC = () => {
  return (
    <div className="w-[1920px] h-[1080px] bg-canvas text-ink flex flex-col justify-between overflow-hidden select-none">
      <PrototypeRibbon rightTag="S10 · 3-Minute Live Demo Filmstrip" />

      {/* Slide Title Bar */}
      <header className="px-14 pt-5 pb-3 flex items-center justify-between gap-6 shrink-0">
        <div>
          <div className="flex items-center gap-3">
            <span className="px-3.5 py-1 rounded-full bg-primary text-white font-mono text-xs font-bold tracking-wider">
              S10 · LIVE DEMO FILMSTRIP
            </span>
            <SyntheticChip label="6 REAL COMPONENT SNAPSHOTS · 3:00 MIN" />
          </div>
          <h1 className="font-display font-extrabold text-[36px] leading-tight text-primary-dark mt-1.5">
            3-Minute End-to-End Proof: From Hinglish Voice to Green Audit Chain
          </h1>
        </div>

        <div className="bg-white border border-border rounded-2xl px-5 py-3 shadow-card flex items-center gap-4 shrink-0">
          <Clock className="w-6 h-6 text-saffron shrink-0" />
          <div>
            <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-saffron-dark">
              Walkthrough Cadence
            </div>
            <div className="text-[15px] font-bold text-ink">
              Persona: Ramesh K. · Jaipur Farmer · Daughter UG Grant
            </div>
          </div>
        </div>
      </header>

      {/* 2x3 Timeline Grid */}
      <main className="flex-1 px-14 pb-4 grid grid-cols-3 grid-rows-2 gap-5 min-h-0">
        {/* FRAME 1: 0:00–0:35 Voice Intake & Read-Back */}
        <article className="relative bg-white border-2 border-border rounded-[20px] p-4 shadow-card flex items-center gap-4 overflow-hidden">
          <CalloutPin num={1} className="absolute top-3 right-3" />
          <ScaledPhone scale={0.365}>
            <S03aVoiceIntake />
          </ScaledPhone>
          <div className="flex-1 flex flex-col justify-between h-full py-1 min-w-0">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-full bg-primary text-white font-mono text-[11px] font-bold">
                  0:00–0:35
                </span>
                <span className="px-2 py-0.5 rounded bg-llm-soft text-llm font-mono text-[10px] font-bold">
                  LLM + READ-BACK
                </span>
              </div>
              <h2 className="font-display font-extrabold text-[20px] text-ink leading-snug mt-2.5 flex items-center gap-2">
                <Mic className="w-4 h-4 text-llm shrink-0" />
                <span>Voice Intake &amp; Read-Back</span>
              </h2>
              <p className="text-[13.5px] text-ink-muted leading-snug mt-2">
                Citizen speaks naturally in Hinglish. Slots extract with confidence scores; mandatory spoken + visual read-back confirms ₹1,20,000 (Synthetic) before rules run.
              </p>
            </div>
            <div className="bg-surface-warm border border-border rounded-xl px-3 py-2.5">
              <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-saffron-dark">
                What It Proves
              </div>
              <div className="text-[13px] font-bold text-ink mt-0.5 leading-snug">
                No silent mishearing on critical numeric income or occupation slots.
              </div>
            </div>
          </div>
        </article>

        {/* FRAME 2: 0:35–1:10 Shortlist + Why-Not */}
        <article className="bg-white border-2 border-border rounded-[20px] p-4 shadow-card flex items-center gap-4 overflow-hidden">
          <ScaledPhone scale={0.365}>
            <S03bShortlist />
          </ScaledPhone>
          <div className="flex-1 flex flex-col justify-between h-full py-1 min-w-0">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-full bg-primary text-white font-mono text-[11px] font-bold">
                  0:35–1:10
                </span>
                <span className="px-2 py-0.5 rounded bg-rule-soft text-rule font-mono text-[10px] font-bold">
                  JSONLOGIC · NO LLM
                </span>
              </div>
              <h2 className="font-display font-extrabold text-[20px] text-ink leading-snug mt-2.5 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-verified shrink-0" />
                <span>Shortlist + Why-Not</span>
              </h2>
              <p className="text-[13.5px] text-ink-muted leading-snug mt-2">
                Deterministic verifier evaluates 4 schemes across distinct states: Eligible, Not Matched, Needs Info (Khatauni), and Source Conflict—each with Clause IDs.
              </p>
            </div>
            <div className="bg-surface-warm border border-border rounded-xl px-3 py-2.5">
              <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-primary">
                What It Proves
              </div>
              <div className="text-[13px] font-bold text-ink mt-0.5 leading-snug">
                Zero &ldquo;approved/guaranteed&rdquo; claims; counterfactuals state verifiable facts only.
              </div>
            </div>
          </div>
        </article>

        {/* FRAME 3: 1:10–1:45 Conflict & Circular Flip */}
        <article className="relative bg-white border-2 border-border rounded-[20px] p-4 shadow-card flex flex-col justify-between overflow-hidden">
          <CalloutPin num={2} className="absolute top-3 right-3" />
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-full bg-conflict text-white font-mono text-[11px] font-bold">
                1:10–1:45
              </span>
              <h2 className="font-display font-extrabold text-[18px] text-ink flex items-center gap-1.5">
                <Scale className="w-4 h-4 text-conflict shrink-0" />
                <span>Conflict &amp; Circular Flip</span>
              </h2>
            </div>
            <span className="px-2 py-0.5 rounded bg-conflict-soft text-conflict font-mono text-[10px] font-bold">
              AUTHORITY LADDER
            </span>
          </div>

          <div className="flex justify-center my-1">
            <ScaledDesktop scale={0.228} label="S03cConflict · Gazette > Circular > Brochure">
              <S03cConflict />
            </ScaledDesktop>
          </div>

          <div className="bg-surface-warm border border-border rounded-xl px-3 py-2 flex items-center justify-between gap-3">
            <div>
              <span className="font-mono text-[10px] font-bold uppercase text-conflict mr-2">
                What It Proves:
              </span>
              <span className="text-[12.5px] font-bold text-ink">
                Newer Circular #41 (₹1.0L) overrides stale Brochure (₹1.5L); ties escalate to Human.
              </span>
            </div>
          </div>
        </article>

        {/* FRAME 4: 1:45–2:15 Doc Pre-Audit & Compression */}
        <article className="bg-white border-2 border-border rounded-[20px] p-4 shadow-card flex items-center gap-4 overflow-hidden">
          <ScaledPhone scale={0.365}>
            <S03dDocuments />
          </ScaledPhone>
          <div className="flex-1 flex flex-col justify-between h-full py-1 min-w-0">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-full bg-saffron text-white font-mono text-[11px] font-bold">
                  1:45–2:15
                </span>
                <span className="px-2 py-0.5 rounded bg-saffron-soft text-saffron-dark font-mono text-[10px] font-bold">
                  RE-PLAN + OCR
                </span>
              </div>
              <h2 className="font-display font-extrabold text-[20px] text-ink leading-snug mt-2.5 flex items-center gap-2">
                <FileCheck2 className="w-4 h-4 text-saffron-dark shrink-0" />
                <span>Doc Pre-Audit &amp; Compression</span>
              </h2>
              <p className="text-[13.5px] text-ink-muted leading-snug mt-2">
                Catches expired Income Certificate and inserts Step #1 &ldquo;Renew at e-Mitra&rdquo;, auto-compresses 6.8 MB receipt to 1.4 MB, and flags OCR name diffs.
              </p>
            </div>
            <div className="bg-surface-warm border border-border rounded-xl px-3 py-2.5">
              <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-saffron-dark">
                What It Proves
              </div>
              <div className="text-[13px] font-bold text-ink mt-0.5 leading-snug">
                Catches rejection causes pre-submit; falls back smoothly if DigiLocker fails.
              </div>
            </div>
          </div>
        </article>

        {/* FRAME 5: 2:15–2:50 Consent Gate & 503 Retry */}
        <article className="relative bg-white border-2 border-border rounded-[20px] p-4 shadow-card flex flex-col justify-between overflow-hidden">
          <CalloutPin num={3} className="absolute top-3 right-3" />
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-full bg-saffron text-white font-mono text-[11px] font-bold">
                2:15–2:50
              </span>
              <h2 className="font-display font-extrabold text-[18px] text-ink flex items-center gap-1.5">
                <Send className="w-4 h-4 text-primary shrink-0" />
                <span>Consent Gate &amp; 503 Retry</span>
              </h2>
            </div>
            <span className="px-2 py-0.5 rounded bg-verified-soft text-verified font-mono text-[10px] font-bold">
              IDEMPOTENT
            </span>
          </div>

          <div className="flex items-center justify-center gap-4 my-0.5">
            <ScaledPhone scale={0.258}>
              <S03eConsent />
            </ScaledPhone>
            <ScaledPhone scale={0.258}>
              <S05aTracking />
            </ScaledPhone>
          </div>

          <div className="bg-surface-warm border border-border rounded-xl px-3 py-2">
            <span className="font-mono text-[10px] font-bold uppercase text-primary mr-2">
              What It Proves:
            </span>
            <span className="text-[12.5px] font-bold text-ink">
              Signed token CNS-9914-OK gates GovPortal submit; 503 retries with same key (no duplicate).
            </span>
          </div>
        </article>

        {/* FRAME 6: 2:50–3:00 Operator Console & Audit Chain Green */}
        <article className="bg-white border-2 border-border rounded-[20px] p-4 shadow-card flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-full bg-verified text-white font-mono text-[11px] font-bold">
                2:50–3:00
              </span>
              <h2 className="font-display font-extrabold text-[18px] text-ink flex items-center gap-1.5">
                <Lock className="w-4 h-4 text-verified shrink-0" />
                <span>Operator &amp; Audit Chain Green</span>
              </h2>
            </div>
            <span className="px-2 py-0.5 rounded bg-verified-soft text-verified font-mono text-[10px] font-bold">
              23 / 23 SHA-256 OK
            </span>
          </div>

          <div className="flex items-center justify-center gap-3 my-1">
            <ScaledDesktop scale={0.184} label="S05b Operator (Masked)">
              <S05bOperatorConsole />
            </ScaledDesktop>
            <ScaledDesktop scale={0.184} label="S07a Audit Chain (Green)">
              <S07aAuditChain forceTampered={false} />
            </ScaledDesktop>
          </div>

          <div className="bg-verified-soft/70 border border-verified/30 rounded-xl px-3 py-2">
            <span className="font-mono text-[10px] font-bold uppercase text-verified mr-2">
              What It Proves:
            </span>
            <span className="text-[12.5px] font-bold text-ink">
              Operator PII masked + verdicts locked; SHA-256 hash chain verifies zero silent overrides.
            </span>
          </div>
        </article>
      </main>

      {/* Bottom Closing Banner */}
      <footer className="w-full bg-primary-dark text-white px-14 py-4 flex items-center justify-between gap-8 border-t-4 border-saffron shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-saffron text-white flex items-center justify-center shrink-0 shadow-sm">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <p className="font-display font-extrabold text-[23px] tracking-tight text-white">
            &ldquo;We&apos;re not building an AI that talks. We&apos;re building one that verifies, recovers from failure, and respects consent.&rdquo;
          </p>
        </div>
        <div className="font-mono text-sm text-amber-200 font-bold shrink-0">
          Scheme Saathi · GENISYS &apos;27
        </div>
      </footer>

      <AnnotationLegend items={FILMSTRIP_CALLOUTS} />
    </div>
  );
};

export default S10Filmstrip;
