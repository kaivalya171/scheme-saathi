import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  Info,
  ArrowRight,
  Scale,
} from 'lucide-react';
import { PrototypeRibbon } from '../ui/PrototypeRibbon';
import {
  ActorChip,
  OutcomeBadge,
  ProvenanceChip,
  SyntheticChip,
} from '../ui/Badges';
import { CalloutPin } from '../ui/CalloutPin';
import { formatINR, useScenario } from '../../state/scenarioStore';
import { CONFLICT_COMPARISON, SCHEMES_SHORTLIST } from '../../fixtures/schemes';
import { CITIZEN_PROFILE } from '../../fixtures/citizenFlow';
import { OutcomeStatus, ProvenanceInfo, SchemeCardData } from '../../fixtures/types';
import { CitizenScreenProps } from './S03aVoiceIntake';

export const S03bShortlist: React.FC<CitizenScreenProps> = ({ onNavigateStep }) => {
  const { toggles, declaredIncome } = useScenario();
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'kisan-support': true,
  });

  const toggleCard = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const brochureProvenance: ProvenanceInfo = {
    sourceLabel: CONFLICT_COMPARISON.brochure.title,
    authorityRank: 3,
    authorityName: 'Brochure',
    effectiveDate: CONFLICT_COMPARISON.brochure.effectiveDate,
    clauseId: CONFLICT_COMPARISON.clauseId,
  };

  const incomeStr = formatINR(declaredIncome);

  // Live deterministic JSONLogic evaluation against declaredIncome & circularFlipped
  const getEffectiveScheme = (scheme: SchemeCardData) => {
    if (scheme.id === 'vidya-setu') {
      const cap = 250000;
      const matches = declaredIncome <= cap;
      const outcome: OutcomeStatus = matches ? 'ELIGIBLE' : 'NOT_CURRENTLY_MATCHED';
      return {
        ...scheme,
        outcome,
        statusLine: matches
          ? 'Appears to meet published criteria'
          : 'Does not currently match published criteria',
        ruleSummary: matches
          ? `Location = Jaipur (Rajasthan) AND Dependent = Daughter entering college AND Annual household income (${incomeStr} synthetic) ≤ ₹2,50,000 cap (synthetic).`
          : `Verified annual household income ${incomeStr} (synthetic) exceeds Vidya Setu ceiling of ₹2,50,000 (synthetic).`,
        whatWouldChangeThis: matches
          ? scheme.whatWouldChangeThis
          : 'A new income certificate issued by Tehsildar / e-Mitra showing verified annual household income ≤ ₹2,50,000 (Synthetic) would change this.',
        isStaleFlipped: false,
      };
    }

    if (scheme.id === 'kisan-support') {
      const cap = toggles.circularFlipped ? 150000 : 100000;
      const matches = declaredIncome <= cap;
      const outcome: OutcomeStatus = matches ? 'ELIGIBLE' : 'NOT_CURRENTLY_MATCHED';

      if (toggles.circularFlipped) {
        return {
          ...scheme,
          outcome,
          statusLine: matches
            ? 'Appears to meet published criteria (Stale Brochure)'
            : 'Does not currently match published criteria (Stale Brochure)',
          ruleSummary: `Brochure income cap ₹1,50,000 (synthetic) vs verified household income ${incomeStr} (Synthetic).`,
          whatWouldChangeThis:
            'Active Dept. Circular No. 41/2025 (Effective 15 Jun 2025, Rank 2) lowers cap to ₹1,00,000 (Synthetic) and supersedes this 2024 brochure.',
          provenance: brochureProvenance,
          isStaleFlipped: true,
        };
      }

      return {
        ...scheme,
        outcome,
        statusLine: matches
          ? 'Appears to meet published criteria'
          : 'Does not currently match published criteria',
        ruleSummary: matches
          ? `Verified annual household income ${incomeStr} (synthetic) is within updated circular ceiling of ₹1,00,000 (synthetic).`
          : `Verified annual household income ${incomeStr} (synthetic) exceeds updated circular ceiling of ₹1,00,000 (synthetic).`,
        isStaleFlipped: false,
      };
    }

    return { ...scheme, isStaleFlipped: false };
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-canvas text-ink overflow-hidden">
      <PrototypeRibbon compact rightTag="Simulated chat" />

      {/* Rich Deep-Teal Header */}
      <header className="bg-primary text-white px-3.5 py-2.5 shrink-0 shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h1 className="font-display font-bold text-[15px] leading-tight">
              Eligibility Shortlist (4 Schemes)
            </h1>
            <p className="text-[11px] text-cyan-100 mt-0.5">
              {CITIZEN_PROFILE.name} · Jaipur · Income {incomeStr} (Synthetic)
            </p>
          </div>
          <SyntheticChip label="DEMO RULES" />
        </div>

        <div className="mt-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <ActorChip
              type="RULE"
              label="Decided by reviewed rule, not by the model"
            />
          </div>
          <CalloutPin num={1} />
        </div>
      </header>

      {/* Scrollable Scheme Cards */}
      <main className="flex-1 overflow-y-auto px-3 py-2 space-y-2">
        {SCHEMES_SHORTLIST.map((rawScheme) => {
          const scheme = getEffectiveScheme(rawScheme);
          const isExpanded = !!expandedIds[scheme.id];
          const isKisan = scheme.id === 'kisan-support';

          const cardBorder =
            scheme.outcome === 'ELIGIBLE'
              ? scheme.isStaleFlipped
                ? 'border-saffron bg-white'
                : 'border-verified/45 bg-white'
              : scheme.outcome === 'NOT_CURRENTLY_MATCHED'
              ? 'border-slate-300 bg-white'
              : scheme.outcome === 'SOURCE_CONFLICT'
              ? 'border-conflict/45 bg-white'
              : 'border-saffron/60 bg-white';

          return (
            <article
              key={scheme.id}
              className={`rounded-card border-2 shadow-card transition-colors overflow-hidden ${cardBorder}`}
            >
              {/* Stale Brochure Warning Banner when circularFlipped is ON */}
              {scheme.isStaleFlipped && (
                <div className="bg-saffron-soft border-b border-saffron px-3 py-1.5 flex items-center gap-1.5 text-[10.5px] font-bold text-saffron-dark">
                  <AlertTriangle className="w-3.5 h-3.5 text-saffron shrink-0" />
                  <span>
                    Stale Brochure State (₹1,50,000 cap Synthetic) — Superseded by Jun 2025 Circular
                  </span>
                </div>
              )}

              {/* Card Header Trigger */}
              <button
                type="button"
                onClick={() => toggleCard(scheme.id)}
                aria-expanded={isExpanded}
                className="w-full text-left px-3 py-2 flex items-start justify-between gap-2 min-h-[44px] hover:bg-surface-warm/60 transition-colors"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <OutcomeBadge outcome={scheme.outcome} compact />
                    <span className="font-mono text-[10px] font-bold text-primary bg-primary-soft px-1.5 py-0.5 rounded">
                      {scheme.benefitAmount}
                    </span>
                  </div>
                  <h2 className="font-display font-bold text-[13px] text-ink mt-1 leading-snug">
                    {scheme.name}
                  </h2>
                  <p className="text-[11px] font-semibold text-ink-muted leading-tight mt-0.5">
                    {scheme.statusLine}
                  </p>
                </div>

                <div className="shrink-0 mt-1 p-1 rounded-lg bg-canvas text-ink-muted">
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </div>
              </button>

              {/* Expanded Details */}
              {isExpanded && (
                <div className="px-3 pb-2.5 pt-1 border-t border-border/70 space-y-2 bg-surface-warm/50">
                  {/* Why / Why-Not Rule Explanation + Provenance */}
                  <div className="relative rounded-xl bg-white border border-border p-2.5">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold uppercase tracking-wider text-primary">
                        <Scale className="w-3 h-3 shrink-0" />
                        {scheme.outcome === 'NOT_CURRENTLY_MATCHED'
                          ? 'Why Not Matched (Rule Check)'
                          : 'Rule Evaluation'}
                      </span>
                      {isKisan && <CalloutPin num={2} />}
                    </div>

                    <p className="text-[11.5px] font-semibold text-ink leading-snug">
                      {scheme.ruleSummary}
                    </p>

                    <div className="mt-2">
                      <ProvenanceChip provenance={scheme.provenance} />
                    </div>
                  </div>

                  {/* Counterfactual "What would change this" Box */}
                  <div className="relative rounded-xl bg-saffron-soft border border-saffron/70 p-2.5">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold uppercase tracking-wider text-saffron-dark">
                        <Info className="w-3 h-3 shrink-0" />
                        What would change this
                      </span>
                      {isKisan && <CalloutPin num={3} />}
                    </div>
                    <p className="text-[11.5px] font-medium text-ink leading-snug">
                      {scheme.whatWouldChangeThis}
                    </p>
                  </div>

                  {scheme.id === 'vidya-setu' && onNavigateStep && (
                    <button
                      type="button"
                      onClick={() => onNavigateStep('documents')}
                      className="w-full min-h-[44px] rounded-xl bg-primary text-white font-display font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-primary-dark transition-colors shadow-sm"
                    >
                      <span>Check Documents for Vidya Setu</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </main>
    </div>
  );
};
