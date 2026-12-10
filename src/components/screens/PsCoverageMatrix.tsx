import React from 'react';
import { CheckCircle2, Layers, Monitor, ShieldCheck } from 'lucide-react';
import { PS02_COVERAGE_ROWS } from '../../fixtures/evaluation';
import { useScenario } from '../../state/scenarioStore';
import { SyntheticChip } from '../ui/Badges';
import { PrototypeRibbon } from '../ui/PrototypeRibbon';

export const PsCoverageMatrix: React.FC = () => {
  const { isShotMode } = useScenario();

  return (
    <div
      className={`${
        isShotMode
          ? 'w-[1920px] h-[1080px] overflow-hidden'
          : 'w-full max-w-[1920px] min-h-[1080px] mx-auto'
      } bg-canvas text-ink flex flex-col font-sans`}
    >
      <PrototypeRibbon rightTag="GENISYS '27 · PS 02 Coverage" />

      <div className="flex-1 px-10 py-6 flex flex-col gap-5 min-h-0">
        {/* Slide-Ready Title Banner */}
        <header className="bg-white rounded-sheet border border-border shadow-card px-8 py-5 flex items-center justify-between gap-6 shrink-0">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-dark via-primary to-indigo-800 text-white flex items-center justify-center shadow-elevated">
              <Layers className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="font-display text-3xl font-extrabold tracking-tight text-ink">
                  PS 02 Requirement Coverage Matrix — Scheme Saathi
                </h1>
                <SyntheticChip label="8 / 8 REQUIREMENTS MAPPED" />
              </div>
              <p className="text-base text-ink-muted mt-1 font-medium">
                GENISYS &apos;27 · MNIT Jaipur · End-to-end traceability from official Problem Statement 02 criteria to interactive prototype screens
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="px-4 py-2.5 rounded-xl bg-verified-soft border-2 border-verified text-verified font-display text-base font-extrabold inline-flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5" />
              <span>100% PS 02 Scope Covered</span>
            </div>
          </div>
        </header>

        {/* Full 8-Row Traceability Matrix */}
        <div className="bg-white rounded-sheet border border-border shadow-card flex-1 flex flex-col min-h-0 overflow-hidden">
          <table className="w-full h-full text-left border-collapse table-fixed">
            <thead>
              <tr className="bg-gradient-to-r from-primary-dark via-primary to-indigo-900 text-white font-display text-base">
                <th className="py-4 px-5 w-[72px] text-center font-extrabold">#</th>
                <th className="py-4 px-5 w-[440px] font-extrabold">
                  Official PS 02 Requirement
                </th>
                <th className="py-4 px-5 w-[310px] font-extrabold">
                  Responsible Agent
                </th>
                <th className="py-4 px-5 w-[270px] font-extrabold">Screen</th>
                <th className="py-4 px-6 font-extrabold">
                  Concrete Prototype Proof
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {PS02_COVERAGE_ROWS.map((row, index) => {
                const isRule =
                  row.agent.includes('No LLM') ||
                  row.agent.includes('Authority Resolver') ||
                  row.agent.includes('Guardrail');
                const isHybrid = row.agent.includes('Operator');

                return (
                  <tr
                    key={row.req}
                    className={
                      index % 2 === 0 ? 'bg-white' : 'bg-surface-warm/70'
                    }
                  >
                    <td className="py-3.5 px-5 text-center">
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-primary-soft text-primary-dark font-mono text-base font-extrabold border border-primary/25">
                        {index + 1}
                      </span>
                    </td>

                    <td className="py-3.5 px-5 font-display text-[17px] font-bold text-ink leading-snug">
                      {row.req}
                    </td>

                    <td className="py-3.5 px-5">
                      <span
                        className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-sm font-bold border ${
                          isHybrid
                            ? 'bg-saffron-soft text-saffron-dark border-amber-400'
                            : isRule
                            ? 'bg-rule-soft text-rule border-cyan-700/30'
                            : 'bg-llm-soft text-llm border-indigo-300'
                        }`}
                      >
                        <ShieldCheck className="w-4 h-4 shrink-0" />
                        <span>{row.agent}</span>
                      </span>
                    </td>

                    <td className="py-3.5 px-5">
                      <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-canvas border border-border font-mono text-sm font-extrabold text-primary-dark">
                        <Monitor className="w-4 h-4 text-saffron shrink-0" />
                        <span>{row.screen}</span>
                      </span>
                    </td>

                    <td className="py-3.5 px-6 text-[16px] text-ink font-medium leading-snug">
                      {row.proof}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
