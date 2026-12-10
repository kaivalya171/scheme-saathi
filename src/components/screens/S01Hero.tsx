import React from 'react';
import {
  Cog,
  RefreshCw,
  ShieldCheck,
  Mic,
  FileCheck2,
  GitCompareArrows,
  Users,
  Building2,
  Sparkles,
} from 'lucide-react';
import { PrototypeRibbon } from '../ui/PrototypeRibbon';
import { SyntheticChip } from '../ui/Badges';
import { CalloutPin, AnnotationLegend } from '../ui/CalloutPin';
import { CalloutItem } from '../../fixtures/types';

const HERO_CALLOUTS: CalloutItem[] = [
  {
    num: 1,
    title: 'Deterministic Rules Core',
    caption: 'LLMs extract & explain; compiled JSONLogic rules decide eligibility.',
  },
  {
    num: 2,
    title: 'Failure Recovery First',
    caption: 'Handles stale circulars, expired certificates, 503 timeouts & DigiLocker drops.',
  },
  {
    num: 3,
    title: 'Consent & Hash Audit',
    caption: 'No submission without citizen token; every step SHA-256 hash-chained.',
  },
];

export const S01Hero: React.FC = () => {
  return (
    <div className="w-[1920px] h-[1080px] bg-canvas text-ink relative overflow-hidden flex flex-col justify-between select-none">
      {/* Persistent Integrity Ribbon */}
      <PrototypeRibbon rightTag="GENISYS '27 | MNIT Jaipur | PS 02" />

      {/* Subtle Warm Radial Ambient Washes */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 82% 28%, rgba(13, 82, 101, 0.12), transparent 46%), radial-gradient(circle at 12% 84%, rgba(217, 107, 8, 0.13), transparent 44%)',
        }}
      />

      {/* Architectural Connected-Nodes SVG Motif Behind Canvas */}
      <svg
        viewBox="0 0 1920 1080"
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          <pattern id="civicGrid" width="80" height="80" patternUnits="userSpaceOnUse">
            <path
              d="M 80 0 L 0 0 0 80"
              fill="none"
              stroke="#0D5265"
              strokeWidth="0.8"
              strokeOpacity="0.06"
            />
          </pattern>
        </defs>
        <rect width="1920" height="1080" fill="url(#civicGrid)" />

        {/* Architectural concentric civic arcs on the right */}
        <g transform="translate(1540, 480)" fill="none">
          <circle r="440" stroke="#0D5265" strokeWidth="1.5" strokeOpacity="0.12" strokeDasharray="10 10" />
          <circle r="335" stroke="#D96B08" strokeWidth="1.5" strokeOpacity="0.16" />
          <circle r="230" stroke="#0D5265" strokeWidth="1.5" strokeOpacity="0.14" strokeDasharray="6 8" />
          <circle r="120" stroke="#0D5265" strokeWidth="2" strokeOpacity="0.18" />
        </g>

        {/* Connected architectural nodes */}
        <g stroke="#0D5265" strokeWidth="2" strokeOpacity="0.18" fill="none">
          <path d="M 1180 220 L 1430 175 L 1710 265 L 1540 480 L 1745 690 L 1380 790 L 1180 560 Z" />
          <path d="M 1430 175 L 1540 480 L 1180 220" stroke="#D96B08" strokeOpacity="0.22" />
          <path d="M 1710 265 L 1380 790" stroke="#0D5265" strokeOpacity="0.14" strokeDasharray="6 6" />
          <path d="M 140 240 L 290 140 L 520 190" stroke="#D96B08" strokeOpacity="0.18" />
          <path d="M 110 860 L 340 760 L 590 890" stroke="#0D5265" strokeOpacity="0.14" />
        </g>

        {/* Teal & Saffron Architectural Nodes */}
        {[
          { x: 1180, y: 220, color: '#0D5265', r: 9 },
          { x: 1430, y: 175, color: '#D96B08', r: 11 },
          { x: 1710, y: 265, color: '#0D5265', r: 9 },
          { x: 1540, y: 480, color: '#0D5265', r: 14 },
          { x: 1745, y: 690, color: '#D96B08', r: 10 },
          { x: 1380, y: 790, color: '#0D5265', r: 10 },
          { x: 1180, y: 560, color: '#D96B08', r: 8 },
          { x: 290, y: 140, color: '#D96B08', r: 7 },
          { x: 340, y: 760, color: '#0D5265', r: 7 },
        ].map((node, i) => (
          <g key={i}>
            <circle cx={node.x} cy={node.y} r={node.r + 10} fill={node.color} fillOpacity="0.08" />
            <circle cx={node.x} cy={node.y} r={node.r} fill={node.color} fillOpacity="0.82" />
            <circle cx={node.x} cy={node.y} r={Math.max(3, node.r - 5)} fill="#F6F2EA" />
          </g>
        ))}
      </svg>

      {/* Main Content Stage */}
      <div className="relative z-10 flex-1 px-24 py-12 flex items-center justify-between gap-16">
        {/* Left Editorial Hero Column */}
        <div className="max-w-[1080px] flex flex-col gap-7">
          {/* Top Tag Pill + Synthetic Data Marker */}
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-primary text-white font-mono text-[16px] font-bold tracking-wider shadow-card">
              <Building2 className="w-4 h-4 text-amber-300" />
              GENISYS &apos;27 | Problem Statement 02
            </span>
            <SyntheticChip label="ALL DEMO SCHEMES & NUMBERS SYNTHETIC" />
          </div>

          {/* Giant Editorial Wordmark + Devanagari Subscript */}
          <div className="flex flex-col gap-2">
            <div className="flex items-baseline gap-6 flex-wrap">
              <h1 className="font-display font-extrabold text-[112px] leading-[0.98] tracking-tight text-primary-dark">
                Scheme Saathi
              </h1>
            </div>
            <div className="flex items-center gap-5 mt-1">
              <span className="font-display font-bold text-[44px] leading-none text-saffron-dark tracking-tight">
                योजना साथी
              </span>
              <span className="h-[2px] w-24 bg-saffron/60 rounded-full" />
              <span className="font-mono text-[17px] font-semibold uppercase tracking-[0.14em] text-primary">
                Agentic Citizen Service Navigator
              </span>
            </div>
          </div>

          {/* Core Tagline */}
          <p className="text-[32px] leading-[1.38] font-medium text-ink max-w-[980px]">
            A verified, voice-first welfare caseworker.{' '}
            <span className="font-bold text-primary-dark underline decoration-saffron/70 decoration-[3px] underline-offset-8">
              Shows its evidence, recovers from failure, respects consent.
            </span>
          </p>

          {/* 3 Crisp Visual Pillar Chips Along a Horizontal Bar */}
          <div className="mt-4 grid grid-cols-3 gap-5 max-w-[1060px]">
            <div className="relative bg-white border-2 border-primary/25 rounded-2xl px-6 py-5 shadow-card flex items-center gap-4">
              <CalloutPin num={1} className="absolute -top-3 -right-3" />
              <div className="w-12 h-12 rounded-xl bg-rule-soft text-rule flex items-center justify-center shrink-0 border border-primary/20">
                <Cog className="w-6 h-6" />
              </div>
              <div>
                <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-primary">
                  Deterministic Core
                </div>
                <div className="font-display font-bold text-[19px] text-ink leading-snug">
                  Rules Decide Eligibility (JSONLogic)
                </div>
              </div>
            </div>

            <div className="relative bg-white border-2 border-saffron/35 rounded-2xl px-6 py-5 shadow-card flex items-center gap-4">
              <CalloutPin num={2} className="absolute -top-3 -right-3" />
              <div className="w-12 h-12 rounded-xl bg-saffron-soft text-saffron-dark flex items-center justify-center shrink-0 border border-saffron/30">
                <RefreshCw className="w-6 h-6" />
              </div>
              <div>
                <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-saffron-dark">
                  Agentic Re-Planning
                </div>
                <div className="font-display font-bold text-[19px] text-ink leading-snug">
                  Recovers From Real Failures
                </div>
              </div>
            </div>

            <div className="relative bg-white border-2 border-verified/30 rounded-2xl px-6 py-5 shadow-card flex items-center gap-4">
              <CalloutPin num={3} className="absolute -top-3 -right-3" />
              <div className="w-12 h-12 rounded-xl bg-verified-soft text-verified flex items-center justify-center shrink-0 border border-verified/25">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-verified">
                  Human Governance
                </div>
                <div className="font-display font-bold text-[19px] text-ink leading-snug">
                  Consent-Gated &amp; Hash-Audited
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Architectural Proof Constellation Card */}
        <div className="w-[540px] shrink-0 flex flex-col gap-5">
          <div className="bg-white/95 border-2 border-border rounded-[26px] p-7 shadow-elevated flex flex-col gap-5">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div>
                <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-saffron-dark">
                  Primary Persona Anchor · Synthetic Case
                </div>
                <div className="font-display font-extrabold text-[22px] text-primary-dark mt-0.5">
                  Ramesh K. · Small Farmer, Jaipur
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-primary-soft text-primary-dark font-mono text-xs font-bold">
                Voice-First
              </span>
            </div>

            <div className="bg-surface-warm border border-border rounded-2xl p-4 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-full bg-llm-soft text-llm flex items-center justify-center shrink-0 border border-indigo-200">
                <Mic className="w-5 h-5" />
              </div>
              <div className="text-[16px] leading-snug text-ink font-medium">
                &ldquo;Main Jaipur ka chhota kisan hoon, meri beti college ja rahi hai, koi sarkari yojana mil sakti hai?&rdquo;
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3">
              <div className="flex items-center justify-between bg-verified-soft/70 border border-verified/25 rounded-xl px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <Sparkles className="w-4 h-4 text-llm shrink-0" />
                  <span className="text-[15px] font-bold text-ink">
                    Vidya Setu Girls College Grant (DEMO)
                  </span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-verified text-white font-mono text-[11px] font-bold">
                  ELIGIBLE
                </span>
              </div>

              <div className="flex items-center justify-between bg-conflict-soft/70 border border-conflict/25 rounded-xl px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <GitCompareArrows className="w-4 h-4 text-conflict shrink-0" />
                  <span className="text-[15px] font-bold text-ink">
                    Circular #41 &gt; Stale Brochure #09
                  </span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-conflict text-white font-mono text-[11px] font-bold">
                  RESOLVED
                </span>
              </div>

              <div className="flex items-center justify-between bg-saffron-soft/80 border border-saffron/35 rounded-xl px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <FileCheck2 className="w-4 h-4 text-saffron-dark shrink-0" />
                  <span className="text-[15px] font-bold text-ink">
                    Consent Gate + 503 Idempotent Retry
                  </span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-saffron text-white font-mono text-[11px] font-bold">
                  AUDITED
                </span>
              </div>
            </div>

            <div className="pt-1 flex items-center justify-between text-[13px] font-mono text-ink-muted">
              <span>Masked ID: XXXX-XXXX-4471</span>
              <span className="text-verified font-bold">SHA-256 Chain: 23/23 OK</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Presenter Strip */}
      <footer className="relative z-10 w-full bg-primary-dark text-white px-24 py-5 flex items-center justify-between border-t-4 border-saffron">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3">
            <Users className="w-5 h-5 text-amber-300" />
            <span className="px-3.5 py-1 rounded-lg bg-white/10 border border-white/25 font-mono text-[17px] font-bold tracking-wide text-amber-200">
              [TEAM NAME]
            </span>
          </div>
          <span className="text-white/40">|</span>
          <span className="px-3.5 py-1 rounded-lg bg-white/10 border border-white/25 font-mono text-[17px] font-semibold text-cyan-100">
            [MEMBERS]
          </span>
          <span className="text-white/40">|</span>
          <span className="px-3.5 py-1 rounded-lg bg-white/10 border border-white/25 font-mono text-[17px] font-semibold text-white">
            [INSTITUTION]
          </span>
        </div>

        <div className="font-mono text-[15px] text-cyan-100 flex items-center gap-3">
          <span className="font-bold text-amber-300">GENISYS &apos;27</span>
          <span>·</span>
          <span>MNIT Jaipur</span>
          <span>·</span>
          <span>Problem Statement 02</span>
        </div>
      </footer>

      <AnnotationLegend items={HERO_CALLOUTS} />
    </div>
  );
};

export default S01Hero;
