import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  FileWarning,
  GitCompareArrows,
  Scale,
  ShieldAlert,
  UserCheck,
} from 'lucide-react';
import { CONFLICT_COMPARISON } from '../../fixtures/schemes';
import { CalloutItem } from '../../fixtures/types';
import { useScenario } from '../../state/scenarioStore';
import {
  ActorChip,
  OutcomeBadge,
  SyntheticChip,
} from '../ui/Badges';
import { AnnotationLegend, CalloutPin } from '../ui/CalloutPin';
import { PrototypeRibbon } from '../ui/PrototypeRibbon';

const CALLOUTS: CalloutItem[] = [
  {
    num: 1,
    title: 'Side-by-Side Staleness Diff',
    caption:
      'Stale Brochure (Rank 3, Apr 2024, ₹1,50,000 cap) vs Newer Dept. Circular (Rank 2, Jun 2025, ₹1,00,000 cap) with instant Before → After verdict shift.',
  },
  {
    num: 2,
    title: 'Deterministic Authority Ladder',
    caption:
      'Gazette (Rank 1) > Dept. Circular (Rank 2) > Brochure (Rank 3). Effective dates break ties within the same rank.',
  },
  {
    num: 3,
    title: 'Undocumented Precedence Escalation',
    caption:
      'When two same-rank, same-date documents disagree, automated decisions are blocked and routed to a human officer.',
  },
];

export const S03cConflict: React.FC = () => {
  const { toggles, flipToggle, isShotMode } = useScenario();
  const { brochure, circular, authorityLadder, escalateConflict } = CONFLICT_COMPARISON;

  const isFlipped = toggles.circularFlipped;
  const isUndocumentedActive = toggles.undocumentedConflict;

  return (
    <div
      className={`${
        isShotMode
          ? 'w-[1440px] h-[900px] overflow-hidden'
          : 'w-full max-w-[1440px] min-h-[900px] mx-auto'
      } bg-canvas text-ink flex flex-col font-sans`}
    >
      <PrototypeRibbon rightTag="Authority & Staleness Engine" />

      <div className="flex-1 px-7 py-4 flex flex-col gap-3.5 min-h-0">
        {/* Top Bar */}
        <header className="flex flex-wrap items-center justify-between gap-4 bg-white rounded-card px-5 py-3 border border-border shadow-card shrink-0">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center shadow-sm">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="font-display text-xl font-extrabold tracking-tight text-ink">
                  Source Conflict &amp; Staleness Resolution
                </h1>
                <ActorChip type="RULE" label="Authority Ladder Resolver (Deterministic)" />
                <SyntheticChip />
              </div>
              <p className="text-xs text-ink-muted mt-0.5">
                Scheme under review: <span className="font-semibold text-ink">{CONFLICT_COMPARISON.schemeName}</span> · Clause{' '}
                <span className="font-mono font-semibold text-primary">{CONFLICT_COMPARISON.clauseId}</span> · Household income: ₹1,20,000 (Synthetic)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => flipToggle('circularFlipped')}
              className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-2 transition-all border-2 ${
                isFlipped
                  ? 'bg-saffron text-white border-saffron-dark shadow-elevated'
                  : 'bg-primary text-white border-primary-dark hover:bg-primary-dark shadow-sm'
              }`}
            >
              <GitCompareArrows className="w-4 h-4 shrink-0" />
              <span>{isFlipped ? 'Flip circular (Showing Stale Brochure)' : 'Flip circular'}</span>
            </button>

            <button
              type="button"
              onClick={() => flipToggle('undocumentedConflict')}
              className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-2 transition-all border-2 ${
                isUndocumentedActive
                  ? 'bg-conflict text-white border-red-900/40 shadow-elevated'
                  : 'bg-surface-warm text-ink border-border hover:border-conflict/60'
              }`}
            >
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>Simulate Undocumented Precedence</span>
            </button>
          </div>
        </header>

        {/* Resolution Banner */}
        <div
          className={`rounded-xl px-4 py-2.5 border-2 flex items-center justify-between gap-3 shrink-0 ${
            isFlipped
              ? 'bg-saffron-soft border-saffron text-saffron-dark'
              : 'bg-verified-soft border-verified text-verified'
          }`}
        >
          <div className="flex items-center gap-2.5 text-sm font-bold">
            {isFlipped ? (
              <AlertTriangle className="w-5 h-5 shrink-0 text-saffron" />
            ) : (
              <CheckCircle2 className="w-5 h-5 shrink-0 text-verified" />
            )}
            <span>
              {isFlipped
                ? 'Flipped to Brochure preview: showing stale ₹1,50,000 rule for comparison'
                : 'Newer authoritative source wins — conflict logged — eligibility recomputed'}
            </span>
          </div>
          <span className="font-mono text-[11px] font-semibold px-2.5 py-1 rounded-md bg-white/80 border border-current/20 shrink-0">
            {isFlipped
              ? 'PREVIEW MODE · Rank 3 Brochure highlighted'
              : 'Audit #11 Logged · Rank 2 Circular controls'}
          </span>
        </div>

        {/* Main Split: Left/Center Comparison + Right Authority Ladder */}
        <div className="grid grid-cols-12 gap-4 flex-1 min-h-0">
          {/* Left 8 columns: Side-by-Side Cards + Before->After Strip */}
          <div className="col-span-8 flex flex-col gap-3 min-h-0">
            <div className="grid grid-cols-2 gap-4 flex-1 min-h-0 relative">
              <div className="absolute -top-2.5 left-3 z-30">
                <CalloutPin num={1} />
              </div>

              {/* Left Card: Brochure (Rank 3) */}
              <div
                className={`rounded-card p-4 flex flex-col justify-between transition-all ${
                  isFlipped
                    ? 'bg-white border-2 border-saffron ring-4 ring-saffron/15 shadow-elevated'
                    : 'bg-surface-warm/80 border border-border opacity-90'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-bold uppercase ${
                        isFlipped
                          ? 'bg-saffron text-white'
                          : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {isFlipped ? 'Previewing Stale Source' : 'Superseded · Rank 3'}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-ink-muted">
                      {brochure.sourceRef}
                    </span>
                  </div>

                  <div>
                    <h2 className="font-display text-base font-extrabold text-ink leading-snug">
                      {brochure.title}
                    </h2>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-ink-muted">
                      <span className="px-2 py-0.5 rounded bg-canvas border border-border font-semibold text-ink">
                        Rank {brochure.rank} · {brochure.authorityName}
                      </span>
                      <span className="font-mono">Effective: {brochure.effectiveDate}</span>
                    </div>
                  </div>

                  <div className="rounded-xl bg-canvas border border-border p-3">
                    <div className="text-[11px] font-semibold uppercase tracking-wide text-ink-muted">
                      Published Income Cap (Stale)
                    </div>
                    <div
                      className={`font-display text-2xl font-extrabold mt-0.5 tabular-nums ${
                        !isFlipped ? 'line-through text-ink-muted' : 'text-saffron-dark'
                      }`}
                    >
                      {brochure.incomeCap}
                    </div>
                    <p className="text-xs text-ink-muted italic mt-1.5 leading-relaxed">
                      {brochure.excerpt}
                    </p>
                  </div>
                </div>

                <div className="pt-3 mt-3 border-t border-border flex items-center justify-between gap-2">
                  <div>
                    <div className="text-[10px] font-mono uppercase text-ink-muted font-semibold">
                      Brochure Rule Outcome
                    </div>
                    <div className="text-xs font-medium text-ink mt-0.5">
                      {brochure.resultNote}
                    </div>
                  </div>
                  <OutcomeBadge outcome={brochure.resultLabel} compact />
                </div>
              </div>

              {/* Right Card: Department Circular (Rank 2) */}
              <div
                className={`rounded-card p-4 flex flex-col justify-between transition-all ${
                  !isFlipped
                    ? 'bg-white border-2 border-primary ring-4 ring-primary/15 shadow-elevated'
                    : 'bg-surface-warm/80 border border-border opacity-90'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-bold uppercase ${
                        !isFlipped
                          ? 'bg-primary text-white'
                          : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {!isFlipped ? 'Controlling Source · Wins' : 'Authoritative · Rank 2'}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-primary">
                      {circular.sourceRef}
                    </span>
                  </div>

                  <div>
                    <h2 className="font-display text-base font-extrabold text-ink leading-snug">
                      {circular.title}
                    </h2>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-ink-muted">
                      <span className="px-2 py-0.5 rounded bg-primary-soft border border-primary/25 font-semibold text-primary-dark">
                        Rank {circular.rank} · {circular.authorityName}
                      </span>
                      <span className="font-mono font-semibold text-ink">
                        Effective: {circular.effectiveDate}
                      </span>
                    </div>
                  </div>

                  <div className="rounded-xl bg-primary-soft/60 border border-primary/25 p-3">
                    <div className="text-[11px] font-semibold uppercase tracking-wide text-primary-dark">
                      Updated Income Cap (Controlling)
                    </div>
                    <div className="font-display text-2xl font-extrabold text-primary-dark mt-0.5 tabular-nums">
                      {circular.incomeCap}
                    </div>
                    <p className="text-xs text-ink mt-1.5 leading-relaxed">
                      {circular.excerpt}
                    </p>
                  </div>
                </div>

                <div className="pt-3 mt-3 border-t border-border flex items-center justify-between gap-2">
                  <div>
                    <div className="text-[10px] font-mono uppercase text-ink-muted font-semibold">
                      Recomputed Rule Outcome
                    </div>
                    <div className="text-xs font-semibold text-ink mt-0.5">
                      {circular.resultNote}
                    </div>
                  </div>
                  <OutcomeBadge outcome={circular.resultLabel} compact />
                </div>
              </div>
            </div>

            {/* Before -> After Eligibility Change Strip */}
            <div className="bg-white rounded-card border border-border px-4 py-3 shadow-card flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-slate-100 text-ink font-mono text-[11px] font-bold">
                  ELIGIBILITY SHIFT
                </span>
                <span className="text-xs font-medium text-ink-muted">
                  Citizen Income ₹1,20,000 (Synthetic):
                </span>
              </div>

              <div className="flex items-center gap-2.5 flex-wrap">
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-canvas border border-border text-xs">
                  <span className="font-semibold text-ink-muted">Before (Brochure ₹1.5L):</span>
                  <OutcomeBadge outcome="ELIGIBLE" compact />
                </div>
                <ArrowRight className="w-4 h-4 text-primary shrink-0" />
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-primary-soft border border-primary/30 text-xs">
                  <span className="font-semibold text-primary-dark">
                    After (Circular ₹1.0L):
                  </span>
                  <OutcomeBadge outcome="NOT_CURRENTLY_MATCHED" compact />
                </div>
              </div>
            </div>
          </div>

          {/* Right 4 columns: Authority Ladder Graphic */}
          <div className="col-span-4 bg-white rounded-card border border-border shadow-card p-4 flex flex-col justify-between relative min-h-0">
            <div className="absolute -top-2.5 right-3 z-30">
              <CalloutPin num={2} />
            </div>

            <div>
              <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-border">
                <h2 className="font-display text-base font-extrabold text-ink">
                  Authority Precedence Ladder
                </h2>
                <span className="px-2 py-0.5 rounded-full bg-rule-soft text-rule text-[10px] font-mono font-bold">
                  DETERMINISTIC
                </span>
              </div>

              <div className="mt-3 space-y-2.5">
                {authorityLadder.map((tier) => {
                  const isControlling = tier.rank === 2 && !isFlipped;
                  const isPreviewBrochure = tier.rank === 3 && isFlipped;
                  return (
                    <div
                      key={tier.rank}
                      className={`rounded-xl p-3 border-2 transition-all ${
                        isControlling
                          ? 'bg-primary-soft border-primary shadow-sm'
                          : isPreviewBrochure
                          ? 'bg-saffron-soft border-saffron shadow-sm'
                          : 'bg-surface-warm border-border'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`px-2 py-0.5 rounded font-mono text-[11px] font-bold ${
                            isControlling
                              ? 'bg-primary text-white'
                              : isPreviewBrochure
                              ? 'bg-saffron text-white'
                              : 'bg-slate-200 text-slate-700'
                          }`}
                        >
                          Rank {tier.rank}
                        </span>
                        <span className="text-[11px] font-semibold text-ink-muted">
                          {tier.weight}
                        </span>
                      </div>
                      <div className="font-display font-bold text-sm text-ink mt-1.5">
                        {tier.name}
                      </div>
                      <div
                        className={`text-xs mt-0.5 font-medium ${
                          isControlling ? 'text-primary-dark font-bold' : 'text-ink-muted'
                        }`}
                      >
                        {tier.status}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-3 rounded-xl bg-canvas border border-border p-3 space-y-1.5">
              <div className="flex items-center justify-between text-[11px] font-mono font-bold text-primary-dark">
                <span>EFFECTIVE-DATE COMPARISON</span>
                <span className="px-1.5 py-0.5 rounded bg-verified-soft text-verified">
                  +429 DAYS NEWER
                </span>
              </div>
              <p className="text-xs text-ink-muted leading-snug">
                Circular (<span className="font-mono text-ink font-semibold">15 Jun 2025</span>) beats Brochure (
                <span className="font-mono text-ink">12 Apr 2024</span>) on both Authority Rank (2 &gt; 3) and Effective Date.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Panel: Undocumented Precedence -> Escalate to Human */}
        <div
          className={`rounded-card p-4 border-2 transition-all relative shrink-0 ${
            isUndocumentedActive
              ? 'bg-conflict-soft border-conflict ring-4 ring-conflict/20 shadow-elevated'
              : 'bg-white border-border shadow-card'
          }`}
        >
          <div className="absolute -top-2.5 left-4 z-30">
            <CalloutPin num={3} />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
            <div className="flex items-center gap-2.5">
              <FileWarning
                className={`w-5 h-5 shrink-0 ${
                  isUndocumentedActive ? 'text-conflict' : 'text-saffron'
                }`}
              />
              <h3 className="font-display text-base font-extrabold text-ink">
                Undocumented Precedence → Escalate to Human
              </h3>
              <OutcomeBadge outcome="SOURCE_CONFLICT" compact />
              <ActorChip type="HUMAN" label="Escalate to District Officer" />
            </div>

            <span
              className={`px-2.5 py-1 rounded-full font-mono text-[11px] font-bold ${
                isUndocumentedActive
                  ? 'bg-conflict text-white'
                  : 'bg-saffron-soft text-saffron-dark border border-amber-300'
              }`}
            >
              {isUndocumentedActive
                ? 'ACTIVE SIMULATION: AUTOMATED VERDICT BLOCKED'
                : 'DOCUMENTED ESCALATION PATH'}
            </span>
          </div>

          <div className="grid grid-cols-12 gap-4 items-center text-xs">
            <div className="col-span-5 bg-surface-warm rounded-xl p-2.5 border border-border space-y-1">
              <div className="font-mono text-[11px] text-ink font-semibold">
                Doc A: {escalateConflict.docA}
              </div>
              <div className="font-mono text-[11px] text-ink font-semibold">
                Doc B: {escalateConflict.docB}
              </div>
            </div>
            <div className="col-span-4 text-ink-muted leading-snug">
              <span className="font-bold text-ink">Conflict Reason: </span>
              {escalateConflict.reason}
            </div>
            <div className="col-span-3 bg-white/90 rounded-xl p-2.5 border border-conflict/30 flex items-start gap-2">
              <UserCheck className="w-4 h-4 text-conflict shrink-0 mt-0.5" />
              <span className="text-ink font-semibold leading-snug">
                {escalateConflict.resolution}
              </span>
            </div>
          </div>
        </div>
      </div>

      <AnnotationLegend items={CALLOUTS} />
    </div>
  );
};
