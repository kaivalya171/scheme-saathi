import React from 'react';
import {
  Ban,
  EyeOff,
  FileWarning,
  Lock,
  ShieldAlert,
  ShieldCheck,
  Volume2,
} from 'lucide-react';
import { SAFETY_GUARDRAILS } from '../../fixtures/operatorAndAudit';
import { CalloutItem } from '../../fixtures/types';
import { useScenario } from '../../state/scenarioStore';
import { ActorChip, SyntheticChip } from '../ui/Badges';
import { AnnotationLegend, CalloutPin } from '../ui/CalloutPin';
import { PrototypeRibbon } from '../ui/PrototypeRibbon';

const CALLOUTS: CalloutItem[] = [
  {
    num: 1,
    title: 'Zero-Promise Output Guard',
    caption:
      'Blocks guarantee or approval phrasing and rewrites every verdict into clause-cited criteria language.',
  },
  {
    num: 2,
    title: 'Injection & Consent Isolation',
    caption:
      'Untrusted PDFs cannot alter JSONLogic rules, and no form payload leaves without a signed consent token.',
  },
  {
    num: 3,
    title: 'PII Masking & RBAC Separation',
    caption:
      'Operators see masked identifiers and verify physical documents without override access to eligibility rules.',
  },
];

const CARD_STYLES: Record<
  string,
  {
    headerBg: string;
    border: string;
    icon: React.ReactNode;
    calloutPin?: number;
  }
> = {
  'consent-gate': {
    headerBg: 'bg-saffron text-white',
    border: 'border-saffron/40',
    icon: <ShieldAlert className="w-4 h-4 shrink-0" />,
    calloutPin: 2,
  },
  'no-guarantee': {
    headerBg: 'bg-primary text-white',
    border: 'border-primary/40',
    icon: <Ban className="w-4 h-4 shrink-0" />,
    calloutPin: 1,
  },
  'prompt-injection': {
    headerBg: 'bg-llm text-white',
    border: 'border-indigo-300',
    icon: <FileWarning className="w-4 h-4 shrink-0" />,
  },
  'privacy-masking': {
    headerBg: 'bg-primary-dark text-white',
    border: 'border-primary/40',
    icon: <EyeOff className="w-4 h-4 shrink-0" />,
    calloutPin: 3,
  },
  'uncertainty-readback': {
    headerBg: 'bg-saffron-dark text-white',
    border: 'border-amber-400',
    icon: <Volume2 className="w-4 h-4 shrink-0" />,
  },
  'operator-limits': {
    headerBg: 'bg-conflict text-white',
    border: 'border-conflict/40',
    icon: <Lock className="w-4 h-4 shrink-0" />,
  },
};

export const S07bSafetyBoard: React.FC = () => {
  const { isShotMode } = useScenario();

  return (
    <div
      className={`${
        isShotMode
          ? 'w-[1440px] h-[900px] overflow-hidden'
          : 'w-full max-w-[1440px] min-h-[900px] mx-auto'
      } bg-canvas text-ink flex flex-col font-sans`}
    >
      <PrototypeRibbon rightTag="Safety & Policy Guardrails" />

      <div className="flex-1 px-7 py-4 flex flex-col gap-4 min-h-0">
        {/* Header + Never-Guarantee Strip */}
        <header className="bg-white rounded-card border border-border shadow-card px-6 py-3.5 flex flex-wrap items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-primary-dark text-white flex items-center justify-center shadow-sm">
              <ShieldCheck className="w-6 h-6 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="font-display text-xl font-extrabold text-ink">
                  Safety Boundaries &amp; Guardrail Enforcement
                </h1>
                <ActorChip type="RULE" label="Deterministic Policy Guards" />
                <SyntheticChip />
              </div>
              <p className="text-xs text-ink-muted mt-0.5">
                Hard architectural invariants enforced before any citizen output, document parse, or simulated portal submission
              </p>
            </div>
          </div>

          <div className="px-4 py-2 rounded-xl bg-saffron-soft border-2 border-saffron text-saffron-dark font-display text-sm font-extrabold tracking-tight shadow-sm">
            Never guarantee · Never fabricate · Never submit without consent
          </div>
        </header>

        {/* 3x2 Rich Card Grid */}
        <div className="grid grid-cols-3 grid-rows-2 gap-4 flex-1 min-h-0">
          {SAFETY_GUARDRAILS.map((item) => {
            const style = CARD_STYLES[item.id] ?? {
              headerBg: 'bg-primary text-white',
              border: 'border-border',
              icon: <ShieldCheck className="w-4 h-4" />,
            };

            return (
              <article
                key={item.id}
                className={`bg-white rounded-card border-2 ${style.border} shadow-card flex flex-col justify-between overflow-hidden relative min-h-0`}
              >
                {style.calloutPin && (
                  <div className="absolute top-2.5 right-2.5 z-30">
                    <CalloutPin num={style.calloutPin} />
                  </div>
                )}

                {/* Rich Colored Tag Header */}
                <div>
                  <div
                    className={`${style.headerBg} px-4 py-2.5 flex items-center justify-between gap-2`}
                  >
                    <div className="flex items-center gap-2">
                      {style.icon}
                      <span className="font-mono text-[11px] font-bold uppercase tracking-wider">
                        {item.tag}
                      </span>
                    </div>
                  </div>

                  {/* Title & Rule Statement */}
                  <div className="px-4 pt-3.5 pb-2">
                    <h2 className="font-display text-lg font-extrabold text-ink leading-snug">
                      {item.title}
                    </h2>
                    <p className="text-[13px] text-ink-muted mt-1.5 leading-relaxed font-medium">
                      {item.rule}
                    </p>
                  </div>
                </div>

                {/* Distinct Concrete Example / Blocked Output Monospace Box */}
                <div className="px-4 pb-4 pt-1">
                  <div className="rounded-xl bg-surface-warm border border-border p-3">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-saffron-dark">
                        Concrete Example / Blocked Output
                      </span>
                      <span className="font-mono text-[10px] text-ink-muted font-semibold">
                        {item.exampleLabel}
                      </span>
                    </div>
                    <p className="font-mono text-[11.5px] text-ink leading-relaxed bg-white rounded-lg p-2.5 border border-border/80">
                      {item.exampleText}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <AnnotationLegend items={CALLOUTS} />
    </div>
  );
};
