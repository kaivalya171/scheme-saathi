import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  FileWarning,
  GitCompareArrows,
  Scale,
  Search,
  UserCheck,
} from 'lucide-react';
import { CONFLICT_COMPARISON } from '../../fixtures/schemes';
import { formatINR } from '../../engine/eligibilityEngine';
import { useWebsite } from '../../state/websiteStore';
import { OutcomeBadge } from '../ui/Badges';

interface CircularsDirectoryPageProps {
  onOpenFinder?: () => void;
}

type RankFilter = 'all' | 1 | 2;

function scrubEmDash(text: string): string {
  return text.replace(/\s*\u2014\s*/g, ': ');
}

export const CircularsDirectoryPage: React.FC<CircularsDirectoryPageProps> = ({
  onOpenFinder,
}) => {
  const {
    language,
    profile,
    evaluatedSchemes,
    useStaleBrochure,
    setUseStaleBrochure,
  } = useWebsite();

  const [searchQuery, setSearchQuery] = useState('');
  const [rankFilter, setRankFilter] = useState<RankFilter>('all');

  const { brochure, circular, authorityLadder, escalateConflict } = CONFLICT_COMPARISON;

  const kisanScheme = evaluatedSchemes.find((s) => s.id === 'kisan-support');
  const incomeDisplay =
    profile.annualIncome !== null ? formatINR(profile.annualIncome) : 'Not entered';

  const filteredSchemes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return evaluatedSchemes.filter((scheme) => {
      if (rankFilter !== 'all' && scheme.provenance.authorityRank !== rankFilter) {
        return false;
      }
      if (!q) return true;
      return (
        scheme.name.toLowerCase().includes(q) ||
        scheme.department.toLowerCase().includes(q) ||
        scheme.categoryTag.toLowerCase().includes(q) ||
        scheme.provenance.clauseId.toLowerCase().includes(q) ||
        scheme.provenance.sourceLabel.toLowerCase().includes(q)
      );
    });
  }, [evaluatedSchemes, rankFilter, searchQuery]);

  const titleText =
    language === 'hi'
      ? 'योजना नियम एवं नीति परिपत्र निर्देशिका'
      : language === 'hinglish'
      ? 'Rules & Policy Circulars Directory (नियम व परिपत्र)'
      : 'Rules & Policy Circulars Directory';

  const subtitleText =
    language === 'hi'
      ? 'सभी 8 डेमो योजनाओं के राजपत्र (Gazette), विभागीय परिपत्र (Circular) और ब्रोशर की प्राथमिकता व स्रोत जांचें।'
      : 'Inspect published rules for all 8 demo schemes, compare outdated pamphlets against controlling department circulars, and verify exact clause numbers.';

  return (
    <div className="space-y-5 sm:space-y-6 min-w-0 overflow-x-hidden">
      {/* Editorial Header + Stale Brochure Comparison Toggle */}
      <section className="bg-white rounded-card border border-border shadow-card overflow-hidden">
        <div className="p-4 sm:p-6 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div className="max-w-3xl min-w-0">
            <div className="flex items-center gap-2 text-xs font-semibold text-primary mb-1.5">
              <Scale className="w-4 h-4 shrink-0" />
              <span>Policy Precedence &amp; Source Directory (DEMO)</span>
            </div>
            <h1 className="font-display text-xl sm:text-3xl font-extrabold text-ink tracking-tight">
              {titleText}
            </h1>
            <p className="text-sm text-ink-muted mt-1.5 leading-relaxed">
              {subtitleText}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 w-full lg:w-auto">
            <button
              type="button"
              onClick={() => setUseStaleBrochure(!useStaleBrochure)}
              className={`touch-target min-h-[44px] w-full sm:w-auto px-4 py-2.5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-2 border-2 transition-colors ${
                useStaleBrochure
                  ? 'bg-saffron text-white border-saffron-dark'
                  : 'bg-primary text-white border-primary-dark hover:bg-primary-dark'
              }`}
            >
              <GitCompareArrows className="w-4 h-4 shrink-0" />
              <span className="text-left sm:text-center">
                {useStaleBrochure
                  ? 'Showing Stale Brochure (Restore Circular)'
                  : 'Compare Stale Brochure vs Controlling Circular'}
              </span>
            </button>
            {onOpenFinder && (
              <button
                type="button"
                onClick={onOpenFinder}
                className="touch-target min-h-[44px] w-full sm:w-auto px-4 py-2.5 rounded-xl text-xs font-bold bg-surface-warm text-ink border border-border hover:border-primary/50 transition-colors"
              >
                Back to Find Schemes
              </button>
            )}
          </div>
        </div>

        {/* Status Strip */}
        <div
          className={`px-4 sm:px-6 py-3 border-t flex flex-wrap items-center justify-between gap-2 text-xs font-semibold ${
            useStaleBrochure
              ? 'bg-saffron-soft border-saffron/40 text-saffron-dark'
              : 'bg-verified-soft border-verified/30 text-verified'
          }`}
        >
          <div className="flex items-start sm:items-center gap-2 min-w-0">
            {useStaleBrochure ? (
              <AlertTriangle className="w-4 h-4 shrink-0 text-saffron mt-0.5 sm:mt-0" />
            ) : (
              <CheckCircle2 className="w-4 h-4 shrink-0 text-verified mt-0.5 sm:mt-0" />
            )}
            <span className="break-words">
              {useStaleBrochure
                ? 'Simulation Active: Testing superseded Rank 3 Brochure (₹1,50,000 Kisan cap) to show how stale pamphlets mislead.'
                : 'Authoritative Policy Active: Rank 1 Gazette and Rank 2 Department Circulars override older Rank 3 Brochures.'}
            </span>
          </div>
          <span className="font-mono text-ink shrink-0">
            Active Profile Income: {incomeDisplay}
          </span>
        </div>

        {/* Authority Ladder Strip (Flat 3-column hairline grid) */}
        <div className="border-t border-border bg-surface-warm/60 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border">
          {authorityLadder.map((tier) => {
            const isControlling = tier.rank === 2 && !useStaleBrochure;
            const isStalePreview = tier.rank === 3 && useStaleBrochure;
            return (
              <div
                key={tier.rank}
                className={`p-4 min-w-0 ${
                  isControlling
                    ? 'bg-primary-soft/50'
                    : isStalePreview
                    ? 'bg-saffron-soft/60'
                    : ''
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span
                    className={`font-mono font-bold ${
                      isControlling
                        ? 'text-primary-dark'
                        : isStalePreview
                        ? 'text-saffron-dark'
                        : 'text-ink-muted'
                    }`}
                  >
                    Rank {tier.rank}
                  </span>
                  <span className="text-[11px] text-ink-muted">{tier.weight}</span>
                </div>
                <div className="font-display text-sm font-extrabold text-ink mt-1">
                  {tier.name}
                </div>
                <div
                  className={`text-xs mt-0.5 ${
                    isControlling
                      ? 'text-primary-dark font-semibold'
                      : isStalePreview
                      ? 'text-saffron-dark font-semibold'
                      : 'text-ink-muted'
                  }`}
                >
                  {isStalePreview && tier.rank === 3
                    ? 'Previewed now (normally superseded by Rank 2)'
                    : tier.status}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Side-by-Side Staleness Diff */}
      <section className="bg-white rounded-card border border-border shadow-card overflow-hidden">
        <div className="px-4 sm:px-6 py-4 border-b border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="min-w-0">
            <h2 className="font-display text-base sm:text-lg font-extrabold text-ink">
              Policy Comparison: {CONFLICT_COMPARISON.schemeName}
            </h2>
            <p className="text-xs text-ink-muted mt-0.5 break-words">
              Clause <span className="font-mono font-semibold text-primary">{CONFLICT_COMPARISON.clauseId}</span> · Comparing outreach booklet vs department circular for income {incomeDisplay}
            </p>
          </div>
          <label className="touch-target inline-flex items-center justify-center sm:justify-start gap-2 cursor-pointer select-none px-3 py-2 rounded-lg bg-surface-warm border border-border text-xs font-bold w-full sm:w-auto shrink-0">
            <input
              type="checkbox"
              checked={useStaleBrochure}
              onChange={(e) => setUseStaleBrochure(e.target.checked)}
              className="w-4 h-4 accent-saffron rounded"
            />
            <span>Simulate Stale Brochure</span>
          </label>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-border">
          {/* Stale Brochure */}
          <div
            className={`p-4 sm:p-6 flex flex-col justify-between gap-4 min-w-0 ${
              useStaleBrochure ? 'bg-saffron-soft/35' : 'bg-surface-warm/40'
            }`}
          >
            <div className="space-y-3 min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span
                  className={`font-mono font-bold uppercase ${
                    useStaleBrochure ? 'text-saffron-dark' : 'text-ink-muted'
                  }`}
                >
                  {useStaleBrochure ? 'Active Preview: Stale Rank 3' : 'Superseded: Rank 3 Brochure'}
                </span>
                <span className="font-mono text-ink-muted">{brochure.sourceRef}</span>
              </div>
              <div>
                <h3 className="font-display text-base font-extrabold text-ink">
                  {brochure.title}
                </h3>
                <p className="text-xs text-ink-muted font-mono mt-0.5">
                  Effective {brochure.effectiveDate}
                </p>
              </div>
              <div className="pt-2 border-t border-border">
                <div className="text-[11px] font-semibold uppercase tracking-wide text-ink-muted">
                  Outdated Brochure Income Cap
                </div>
                <div
                  className={`font-display text-2xl font-extrabold mt-0.5 tabular-nums ${
                    useStaleBrochure ? 'text-saffron-dark' : 'line-through text-ink-muted'
                  }`}
                >
                  {brochure.incomeCap}
                </div>
                <p className="text-xs text-ink-muted italic mt-1.5 leading-relaxed">
                  {brochure.excerpt}
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-border flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs text-ink-muted">{brochure.resultNote}</span>
              <OutcomeBadge outcome={brochure.resultLabel} compact />
            </div>
          </div>

          {/* Controlling Circular */}
          <div
            className={`p-4 sm:p-6 flex flex-col justify-between gap-4 min-w-0 ${
              !useStaleBrochure ? 'bg-primary-soft/25' : 'bg-white'
            }`}
          >
            <div className="space-y-3 min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span
                  className={`font-mono font-bold uppercase ${
                    !useStaleBrochure ? 'text-primary-dark' : 'text-ink-muted'
                  }`}
                >
                  {!useStaleBrochure ? 'Controlling Policy: Rank 2 Wins' : 'Authoritative: Rank 2'}
                </span>
                <span className="font-mono text-primary font-semibold">
                  {circular.sourceRef}
                </span>
              </div>
              <div>
                <h3 className="font-display text-base font-extrabold text-ink">
                  {circular.title}
                </h3>
                <p className="text-xs text-ink-muted font-mono mt-0.5">
                  Effective {circular.effectiveDate}
                </p>
              </div>
              <div className="pt-2 border-t border-border">
                <div className="text-[11px] font-semibold uppercase tracking-wide text-primary-dark">
                  Updated Circular Income Cap
                </div>
                <div className="font-display text-2xl font-extrabold text-primary-dark mt-0.5 tabular-nums">
                  {circular.incomeCap}
                </div>
                <p className="text-xs text-ink mt-1.5 leading-relaxed">
                  {circular.excerpt}
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-border flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-ink">
                {kisanScheme ? kisanScheme.statusLine : circular.resultNote}
              </span>
              <OutcomeBadge
                outcome={kisanScheme ? kisanScheme.outcome : circular.resultLabel}
                compact
              />
            </div>
          </div>
        </div>
      </section>

      {/* Human Escalation Notice for Undocumented Equal-Rank Ties */}
      <section className="rounded-card border border-conflict/40 bg-conflict-soft/55 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-conflict/20">
          <div className="flex items-start sm:items-center gap-2 min-w-0">
            <FileWarning className="w-5 h-5 text-conflict shrink-0 mt-0.5 sm:mt-0" />
            <h2 className="font-display text-sm sm:text-base font-extrabold text-ink">
              Undocumented Equal-Rank Policy Conflict: Escalated to Officer
            </h2>
          </div>
          <OutcomeBadge outcome="SOURCE_CONFLICT" compact />
        </div>

        <div className="mt-3 grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-4 text-xs">
          <div className="space-y-1 font-mono text-ink break-words">
            <div>
              <span className="font-bold">Doc A:</span> {scrubEmDash(escalateConflict.docA)}
            </div>
            <div>
              <span className="font-bold">Doc B:</span> {scrubEmDash(escalateConflict.docB)}
            </div>
          </div>
          <div className="text-ink-muted leading-relaxed">
            <span className="font-bold text-ink">Why automated check stops: </span>
            {scrubEmDash(escalateConflict.reason)}
          </div>
          <div className="flex items-start gap-2 text-ink font-semibold leading-relaxed">
            <UserCheck className="w-4 h-4 text-conflict shrink-0 mt-0.5" />
            <span>{scrubEmDash(escalateConflict.resolution)}</span>
          </div>
        </div>
      </section>

      {/* All 8 Schemes & Policy Sources Directory */}
      <section className="bg-white rounded-card border border-border shadow-card overflow-hidden">
        <div className="p-4 sm:p-6 border-b border-border flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-start sm:items-center gap-2.5 min-w-0">
            <BookOpen className="w-5 h-5 text-primary shrink-0 mt-0.5 sm:mt-0" />
            <div className="min-w-0">
              <h2 className="font-display text-base sm:text-lg font-extrabold text-ink">
                All 8 Published Schemes &amp; Policy Sources (DEMO)
              </h2>
              <p className="text-xs text-ink-muted">
                Live check for {profile.name} ({profile.district}, income {incomeDisplay})
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 w-full lg:w-auto">
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by scheme, clause, dept..."
                aria-label="Filter circulars and schemes"
                className="w-full min-h-[44px] sm:min-h-[38px] pl-9 pr-3 py-2 rounded-lg border border-border bg-canvas text-xs text-ink focus:outline-none focus:border-primary"
              />
            </div>

            <div className="inline-flex rounded-lg bg-canvas p-0.5 border border-border w-full sm:w-auto justify-between sm:justify-start">
              {(
                [
                  { id: 'all', label: 'All Ranks' },
                  { id: 1, label: 'Rank 1 Gazette' },
                  { id: 2, label: 'Rank 2 Circular' },
                ] as const
              ).map((item) => (
                <button
                  key={String(item.id)}
                  type="button"
                  onClick={() => setRankFilter(item.id)}
                  className={`flex-1 sm:flex-initial min-h-[38px] px-3 py-1.5 rounded-md text-xs font-bold transition-colors ${
                    rankFilter === item.id
                      ? 'bg-primary text-white'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-x divide-border">
          {filteredSchemes.map((scheme) => (
            <article
              key={scheme.id}
              className="p-4 sm:p-5 flex flex-col justify-between gap-3 hover:bg-surface-warm/40 transition-colors min-w-0"
            >
              <div className="space-y-2.5 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold text-primary-dark break-words">
                    Rank {scheme.provenance.authorityRank} · {scheme.provenance.authorityName} · Clause {scheme.provenance.clauseId}
                  </span>
                  <OutcomeBadge outcome={scheme.outcome} compact />
                </div>

                <div>
                  <h3 className="font-display text-base font-extrabold text-ink">
                    {scheme.name}
                  </h3>
                  <p className="text-xs text-ink-muted mt-0.5">
                    {scheme.department} · <span className="font-semibold text-primary-dark">{scheme.benefitSummary}</span>
                  </p>
                </div>

                <p className="text-xs text-ink leading-relaxed">{scheme.summary}</p>

                <div className="pt-2 border-t border-border text-xs space-y-1">
                  <div className="text-[11px] font-mono text-ink-muted break-words">
                    Source: {scheme.provenance.sourceLabel} · Effective {scheme.provenance.effectiveDate}
                  </div>
                  <p className="text-ink leading-snug">{scrubEmDash(scheme.ruleExplanation)}</p>
                  {scheme.conflictDocs && (
                    <p className="text-[11px] font-semibold text-saffron-dark">
                      {scheme.conflictDocs.undocumentedTie
                        ? `Conflict note: ${scheme.conflictDocs.brochureSourceLabel} vs ${scheme.conflictDocs.circularSourceLabel} (${scheme.conflictDocs.circularDate})`
                        : `Superseding policy: Circular cap ${formatINR(scheme.conflictDocs.circularCap)} overrides Brochure cap ${formatINR(scheme.conflictDocs.brochureCap)}.`}
                    </p>
                  )}
                </div>
              </div>

              <div className="pt-2 border-t border-border flex flex-wrap items-center justify-between gap-2 text-[11px] text-ink-muted">
                <span className="font-semibold text-ink">
                  {scheme.decidedBy === 'HUMAN' ? 'Officer Review Required' : 'Rule Engine Verified'}
                </span>
                <span>
                  Required: {scheme.requiredDocs.slice(0, 2).join(', ')}
                  {scheme.requiredDocs.length > 2 ? ` +${scheme.requiredDocs.length - 2}` : ''}
                </span>
              </div>
            </article>
          ))}
        </div>

        {filteredSchemes.length === 0 && (
          <div className="text-center py-10 text-sm text-ink-muted">
            No schemes matched your filter. Try clearing the search box or switching to &ldquo;All Ranks&rdquo;.
          </div>
        )}
      </section>
    </div>
  );
};
