import React from 'react';
import {
  AlertTriangle,
  BarChart3,
  Clock,
  FlaskConical,
  Info,
  ShieldAlert,
} from 'lucide-react';
import { EVAL_METRICS, RED_TEAM_CASES } from '../../fixtures/evaluation';
import { CalloutItem } from '../../fixtures/types';
import { useScenario } from '../../state/scenarioStore';
import { SyntheticChip } from '../ui/Badges';
import { AnnotationLegend, CalloutPin } from '../ui/CalloutPin';
import { PrototypeRibbon } from '../ui/PrototypeRibbon';

const CALLOUTS: CalloutItem[] = [
  {
    num: 1,
    title: 'Pre-Tuning Frozen Protocol',
    caption:
      'All 30 synthetic cases are frozen prior to tuning; targets are explicitly marked NOT YET MEASURED.',
  },
  {
    num: 2,
    title: 'Zero-Fabrication Metrics Table',
    caption:
      'Measured column shows "pending" rather than invented benchmark numbers until offline evaluation runs complete.',
  },
  {
    num: 3,
    title: 'Adversarial Suite & Honest Limits',
    caption:
      'Pairs 6 concrete red-team attack vectors with transparent prototype boundaries (simulated APIs, noisy ASR, human legal review).',
  },
];

export const S09EvalDashboard: React.FC = () => {
  const { isShotMode } = useScenario();

  return (
    <div
      className={`${
        isShotMode
          ? 'w-[1440px] h-[900px] overflow-hidden'
          : 'w-full max-w-[1440px] min-h-[900px] mx-auto'
      } bg-canvas text-ink flex flex-col font-sans`}
    >
      <PrototypeRibbon rightTag="Evaluation Protocol" />

      <div className="flex-1 px-7 py-4 flex flex-col gap-3.5 min-h-0">
        {/* Header */}
        <header className="bg-white rounded-card border border-border shadow-card px-5 py-3 flex flex-wrap items-center justify-between gap-4 shrink-0 relative">
          <div className="absolute -top-2.5 left-4 z-30">
            <CalloutPin num={1} />
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center shadow-sm">
              <BarChart3 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="font-display text-xl font-extrabold text-ink">
                  Evaluation Framework &amp; Target Metrics
                </h1>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-saffron text-white font-mono text-[11px] font-extrabold tracking-wide shadow-sm">
                  <Clock className="w-3.5 h-3.5" />
                  TARGET — NOT YET MEASURED
                </span>
                <SyntheticChip label="BENCHMARK SPEC · DEMO" />
              </div>
              <div className="mt-1 flex items-center gap-2 text-xs text-ink-muted">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-primary-soft text-primary-dark font-mono font-semibold text-[11px]">
                  <FlaskConical className="w-3 h-3" />
                  30 frozen synthetic cases · frozen before tuning
                </span>
                <span>·</span>
                <span>Benchmarked against single-prompt RAG &amp; unconstrained agent baselines</span>
              </div>
            </div>
          </div>
        </header>

        {/* Clean Data Table of EVAL_METRICS */}
        <div className="bg-white rounded-card border border-border shadow-card flex-1 flex flex-col min-h-0 overflow-hidden relative">
          <div className="absolute top-2.5 right-4 z-30">
            <CalloutPin num={2} />
          </div>

          <div className="px-5 py-2.5 bg-primary-dark text-white flex items-center justify-between text-xs shrink-0">
            <span className="font-mono font-bold tracking-wide">
              EVALUATION RUBRIC (8 METRICS · PRE-TUNING TARGETS)
            </span>
            <span className="font-mono text-[11px] text-amber-200">
              Measured column stays &quot;pending&quot; until frozen suite execution
            </span>
          </div>

          <div className="flex-1 overflow-y-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-surface-warm border-b-2 border-border sticky top-0 z-10">
                <tr className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  <th className="py-2.5 px-5 w-[260px]">Metric</th>
                  <th className="py-2.5 px-3 w-[125px]">Target</th>
                  <th className="py-2.5 px-3 w-[255px]">Baseline</th>
                  <th className="py-2.5 px-3 w-[115px]">Measured</th>
                  <th className="py-2.5 px-5">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-[13px]">
                {EVAL_METRICS.map((row) => (
                  <tr key={row.id} className="hover:bg-canvas/50">
                    <td className="py-2.5 px-5 font-display font-bold text-ink">
                      {row.metric}
                    </td>
                    <td className="py-2.5 px-3 font-mono font-extrabold text-primary tabular-nums">
                      {row.target}
                    </td>
                    <td className="py-2.5 px-3 text-xs text-ink-muted font-medium">
                      {row.baseline}
                    </td>
                    <td className="py-2.5 px-3">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-saffron-soft text-saffron-dark border border-amber-300 font-mono text-[11px] font-bold">
                        <Clock className="w-3 h-3" />
                        {row.measured}
                      </span>
                    </td>
                    <td className="py-2.5 px-5 text-xs text-ink-muted leading-snug">
                      {row.notes}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Bottom Two-Column Row */}
        <div className="grid grid-cols-12 gap-4 shrink-0 relative">
          <div className="absolute -top-2.5 left-4 z-30">
            <CalloutPin num={3} />
          </div>

          {/* Left: 6 Adversarial Red-Team Cases */}
          <div className="col-span-7 bg-white rounded-card border border-border shadow-card p-4">
            <div className="flex items-center justify-between mb-2.5">
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-conflict" />
                <h2 className="font-display text-sm font-extrabold text-ink">
                  6 Adversarial Red-Team Cases
                </h2>
              </div>
              <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-conflict-soft text-conflict">
                SAFETY SUITE
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {RED_TEAM_CASES.map((item) => (
                <div
                  key={item}
                  className="rounded-xl bg-surface-warm border border-border px-3 py-2 text-xs font-mono text-ink leading-snug flex items-start gap-2"
                >
                  <AlertTriangle className="w-3.5 h-3.5 text-saffron shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Honest Limits & Non-Claims */}
          <div className="col-span-5 bg-surface-warm rounded-card border-2 border-primary/30 shadow-card p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Info className="w-4 h-4 text-primary" />
                  <h2 className="font-display text-sm font-extrabold text-primary-dark">
                    Honest Limits &amp; Non-Claims
                  </h2>
                </div>
                <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-primary-soft text-primary-dark">
                  TRANSPARENCY
                </span>
              </div>

              <ul className="space-y-1.5 text-xs text-ink leading-snug">
                <li className="flex items-start gap-2">
                  <span className="font-mono font-bold text-saffron-dark">•</span>
                  <span>
                    <strong>No live API integration yet:</strong> GovPortal, DigiLocker, and e-Mitra endpoints are simulated with scripted responses.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-mono font-bold text-saffron-dark">•</span>
                  <span>
                    <strong>ASR accuracy varies with background noise:</strong> Rural dialect &amp; market noise require mandatory spoken/visual read-back confirmation.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-mono font-bold text-saffron-dark">•</span>
                  <span>
                    <strong>Rules require human legal review:</strong> JSONLogic eligibility encodings must be audited by domain officers before live deployment.
                  </span>
                </li>
              </ul>
            </div>

            <div className="mt-2 pt-2 border-t border-border font-mono text-[11px] text-ink-muted">
              No synthetic target is presented as a measured production outcome.
            </div>
          </div>
        </div>
      </div>

      <AnnotationLegend items={CALLOUTS} />
    </div>
  );
};
