import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  Hash,
  Inbox,
  Lock,
  RefreshCw,
  Send,
  ShieldCheck,
  UserCog,
  WifiOff,
} from 'lucide-react';
import { DOCUMENTS_LIST } from '../../fixtures/citizenFlow';
import { AUDIT_CHAIN_ENTRIES, OPERATOR_QUEUE } from '../../fixtures/operatorAndAudit';
import { SCHEMES_SHORTLIST } from '../../fixtures/schemes';
import { CalloutItem } from '../../fixtures/types';
import { useScenario } from '../../state/scenarioStore';
import {
  ActorChip,
  OutcomeBadge,
  ProvenanceChip,
  SyntheticChip,
} from '../ui/Badges';
import { AnnotationLegend, CalloutPin } from '../ui/CalloutPin';
import { PrototypeRibbon } from '../ui/PrototypeRibbon';

type ConsoleViewMode = 'live' | 'empty' | 'error';

const CALLOUTS: CalloutItem[] = [
  {
    num: 1,
    title: 'Masked Verification Queue',
    caption:
      'All citizen identifiers (Aadhaar, phone) are masked by default for CSC / e-Mitra counter operators.',
  },
  {
    num: 2,
    title: 'Locked JSONLogic Verdicts',
    caption:
      'Operators verify physical documents and pre-audit OCR flags, but cannot alter deterministic rule verdicts.',
  },
  {
    num: 3,
    title: 'Counter Actions & Live Audit',
    caption:
      'Status updates, e-Mitra handoff escalations, and SHA-256 hash-chained audit events are logged immediately.',
  },
];

export const S05bOperatorConsole: React.FC = () => {
  const { operatorStatus, setOperatorStatus, isShotMode, liveAuditEntries, appendAuditEvent } =
    useScenario();
  const [selectedCaseId, setSelectedCaseId] = useState<string>(OPERATOR_QUEUE[0].caseId);
  const [viewMode, setViewMode] = useState<ConsoleViewMode>('live');
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({
    'doc-aadhaar': true,
    'doc-admission': true,
  });
  const [escalatedSent, setEscalatedSent] = useState(false);

  const activeCase =
    OPERATOR_QUEUE.find((c) => c.caseId === selectedCaseId) ?? OPERATOR_QUEUE[0];

  const lockedSchemes = SCHEMES_SHORTLIST.slice(0, 2);
  const fallbackAuditEntry = AUDIT_CHAIN_ENTRIES[AUDIT_CHAIN_ENTRIES.length - 1];
  const latestAuditEntry = isShotMode
    ? fallbackAuditEntry
    : liveAuditEntries[liveAuditEntries.length - 1] ?? fallbackAuditEntry;

  const handleSendHandoffSlip = () => {
    if (!escalatedSent && !isShotMode) {
      appendAuditEvent('CSC Operator', 'HUMAN', 'EMITRA_HANDOFF_SLIP_SENT');
    }
    setEscalatedSent(true);
  };

  const toggleDocChecked = (id: string) => {
    setCheckedDocs((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div
      className={`${
        isShotMode
          ? 'w-[1440px] h-[900px] overflow-hidden'
          : 'w-full max-w-[1440px] min-h-[900px] mx-auto'
      } bg-canvas text-ink flex flex-col font-sans`}
    >
      <PrototypeRibbon operatorMasked rightTag={`Case: ${activeCase.caseId}`} />

      <div className="flex-1 px-6 py-3.5 flex flex-col gap-3 min-h-0">
        {/* Top Console Header */}
        <header className="bg-white rounded-card border border-border shadow-card px-5 py-2.5 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-primary-dark text-white flex items-center justify-center">
              <UserCog className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="font-display text-lg font-extrabold text-ink">
                  Scheme Saathi — Operator Console (Simulated)
                </h1>
                <ActorChip type="HUMAN" label="Role: Operator" />
                <SyntheticChip label="PII MASKED · DEMO" />
              </div>
              <p className="text-[11px] text-ink-muted">
                Jaipur Rural CSC / e-Mitra Verification Desk · Operators verify documents &amp; counter workflow only
              </p>
            </div>
          </div>

          {/* View Mode Switcher */}
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono font-semibold text-ink-muted">
              Console State:
            </span>
            <div className="inline-flex rounded-xl bg-canvas p-1 border border-border">
              {(
                [
                  { id: 'live', label: 'Live Case' },
                  { id: 'empty', label: 'Empty Queue' },
                  { id: 'error', label: 'Sync Error' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setViewMode(tab.id)}
                  className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
                    viewMode === tab.id
                      ? tab.id === 'error'
                        ? 'bg-conflict text-white'
                        : 'bg-primary text-white'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </header>

        {/* Empty Queue State */}
        {viewMode === 'empty' && (
          <div className="flex-1 bg-white rounded-card border border-border shadow-card flex flex-col items-center justify-center p-10 text-center">
            <div className="w-16 h-16 rounded-2xl bg-verified-soft text-verified flex items-center justify-center mb-4">
              <Inbox className="w-8 h-8" />
            </div>
            <h2 className="font-display text-2xl font-extrabold text-ink">
              Verification Queue Empty (Simulated)
            </h2>
            <p className="text-sm text-ink-muted max-w-md mt-2">
              All pending citizen document pre-audit packets in Jaipur Rural CSC queue have been processed.
            </p>
            <button
              type="button"
              onClick={() => setViewMode('live')}
              className="mt-5 min-h-[44px] px-5 py-2.5 rounded-xl bg-primary text-white text-sm font-bold hover:bg-primary-dark"
            >
              Return to Live Case
            </button>
          </div>
        )}

        {/* Sync Error State */}
        {viewMode === 'error' && (
          <div className="flex-1 bg-white rounded-card border-2 border-conflict shadow-card flex flex-col items-center justify-center p-10 text-center">
            <div className="w-16 h-16 rounded-2xl bg-conflict-soft text-conflict flex items-center justify-center mb-4">
              <WifiOff className="w-8 h-8" />
            </div>
            <h2 className="font-display text-2xl font-extrabold text-conflict">
              GovPortal Sync Timeout — HTTP 503 (Simulated)
            </h2>
            <p className="text-sm text-ink-muted max-w-lg mt-2">
              Unable to reach upstream state scholarship portal. Local document audit notes and masked case state remain safely cached; idempotent retry key{' '}
              <span className="font-mono font-semibold text-ink">IDEM-SYN-4471-VS01</span> is queued.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setViewMode('live')}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-primary text-white text-sm font-bold inline-flex items-center gap-2 hover:bg-primary-dark"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Retry Sync &amp; Resume Live Case</span>
              </button>
            </div>
          </div>
        )}

        {/* Live Case 3-Column Layout: 310px | flex-1 | 310px */}
        {viewMode === 'live' && (
          <div className="grid grid-cols-[310px_1fr_310px] gap-4 flex-1 min-h-0">
            {/* LEFT COLUMN (310px): Verify Documents Queue */}
            <aside className="bg-white rounded-card border border-border shadow-card p-3.5 flex flex-col min-h-0 relative">
              <div className="absolute -top-2.5 left-3 z-30">
                <CalloutPin num={1} />
              </div>

              <div className="flex items-center justify-between pb-2.5 border-b border-border shrink-0">
                <h2 className="font-display text-sm font-extrabold text-ink">
                  Verify Documents Queue
                </h2>
                <span className="px-2 py-0.5 rounded-full bg-primary-soft text-primary-dark font-mono text-[11px] font-bold">
                  {OPERATOR_QUEUE.length} Cases
                </span>
              </div>

              <div className="mt-2.5 space-y-2 overflow-y-auto pr-0.5 flex-1">
                {OPERATOR_QUEUE.map((item) => {
                  const isActive = item.caseId === activeCase.caseId;
                  const displayStatus =
                    item.caseId === OPERATOR_QUEUE[0].caseId ? operatorStatus : item.status;

                  return (
                    <button
                      key={item.caseId}
                      type="button"
                      onClick={() => {
                        setSelectedCaseId(item.caseId);
                        setEscalatedSent(false);
                      }}
                      className={`w-full text-left rounded-xl p-3 border-2 transition-all ${
                        isActive
                          ? 'bg-primary-soft/75 border-primary shadow-sm'
                          : 'bg-surface-warm/70 border-border hover:border-primary/40'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="font-mono text-[10px] font-bold text-primary-dark">
                          {item.caseId}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            displayStatus === 'Ready'
                              ? 'bg-verified-soft text-verified'
                              : displayStatus === 'In process'
                              ? 'bg-saffron-soft text-saffron-dark'
                              : 'bg-slate-200 text-slate-700'
                          }`}
                        >
                          {displayStatus}
                        </span>
                      </div>

                      <div className="mt-1 flex items-baseline justify-between gap-2">
                        <span className="font-display font-bold text-sm text-ink">
                          {item.citizenName}
                        </span>
                        <span className="font-mono text-[11px] text-ink-muted">
                          {item.maskedId}
                        </span>
                      </div>

                      <div className="text-[11px] text-ink-muted mt-0.5">
                        {item.location} · {item.submittedAt}
                      </div>

                      <div className="mt-2 flex flex-wrap gap-1">
                        {item.alerts.map((alert) => (
                          <span
                            key={alert.label}
                            className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${
                              alert.severity === 'conflict'
                                ? 'bg-conflict-soft text-conflict border-conflict/30'
                                : alert.severity === 'saffron'
                                ? 'bg-saffron-soft text-saffron-dark border-saffron/30'
                                : 'bg-primary-soft text-primary-dark border-primary/20'
                            }`}
                          >
                            {alert.label}
                          </span>
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* CENTER COLUMN (flex-1): Case Summary, Locked Verdicts, Pre-Audit Checklist */}
            <main className="bg-white rounded-card border border-border shadow-card p-4 flex flex-col gap-3 min-h-0 relative">
              <div className="absolute -top-2.5 left-4 z-30">
                <CalloutPin num={2} />
              </div>

              {/* Case Summary Bar */}
              <div className="rounded-xl bg-surface-warm border border-border px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 shrink-0">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="font-display text-base font-extrabold text-ink">
                      {activeCase.citizenName} · Masked: {activeCase.maskedId}
                    </h2>
                    <span className="px-2 py-0.5 rounded bg-slate-200 text-ink font-mono text-[10px] font-bold">
                      Phone: +91 98XXX-XX312
                    </span>
                  </div>
                  <div className="text-xs text-ink-muted mt-0.5">
                    {activeCase.location} · {activeCase.ageCategory} · Income: ₹1,20,000/yr (Synthetic)
                  </div>
                </div>
                <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-primary-soft text-primary-dark border border-primary/20">
                  {activeCase.caseId}
                </span>
              </div>

              {/* Locked Rule Verdict Banner + 2 Locked Scheme Verdict Cards */}
              <div className="space-y-2 shrink-0">
                <div className="rounded-xl bg-primary-dark text-white px-3.5 py-2 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-bold">
                    <Lock className="w-4 h-4 text-amber-300 shrink-0" />
                    <span>
                      Operators cannot change a rule verdict — Decided by reviewed JSONLogic rule
                    </span>
                  </div>
                  <ActorChip type="RULE" label="Verdict Locked (No Override)" />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {lockedSchemes.map((scheme) => (
                    <div
                      key={scheme.id}
                      className={`rounded-xl p-3 border-2 ${
                        scheme.outcome === 'ELIGIBLE'
                          ? 'bg-verified-soft/45 border-verified/35'
                          : 'bg-slate-50 border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <OutcomeBadge outcome={scheme.outcome} compact />
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-800 text-white font-mono text-[10px] font-bold">
                          <Lock className="w-3 h-3" />
                          LOCKED
                        </span>
                      </div>
                      <div className="font-display font-bold text-xs text-ink">
                        {scheme.name}
                      </div>
                      <div className="text-[11px] text-ink-muted mt-0.5 leading-snug">
                        {scheme.statusLine} · {scheme.benefitAmount}
                      </div>
                      <div className="mt-2">
                        <ProvenanceChip provenance={scheme.provenance} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Document Pre-Audit Checklist */}
              <div className="flex-1 flex flex-col min-h-0">
                <div className="flex items-center justify-between mb-2 shrink-0">
                  <div className="flex items-center gap-2">
                    <ClipboardCheck className="w-4 h-4 text-primary" />
                    <h3 className="font-display text-sm font-extrabold text-ink">
                      Document Pre-Audit Checklist (OCR &amp; Provenance)
                    </h3>
                  </div>
                  <span className="text-[11px] font-mono text-ink-muted">
                    Click checkbox to mark counter check
                  </span>
                </div>

                <div className="space-y-2 overflow-y-auto pr-1 flex-1">
                  {DOCUMENTS_LIST.map((doc) => {
                    const isChecked = !!checkedDocs[doc.id];
                    const hasIssue = doc.status === 'expired' || doc.status === 'mismatch';
                    return (
                      <div
                        key={doc.id}
                        className={`rounded-xl p-2.5 border flex items-start justify-between gap-3 ${
                          doc.status === 'expired'
                            ? 'bg-saffron-soft/60 border-saffron/45'
                            : doc.status === 'mismatch'
                            ? 'bg-conflict-soft/50 border-conflict/40'
                            : 'bg-surface-warm border-border'
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-display font-bold text-xs text-ink">
                              {doc.name.en}
                            </span>
                            <span className="px-2 py-0.5 rounded bg-white border border-border font-mono text-[10px] font-semibold text-primary-dark">
                              {doc.source}
                            </span>
                            <span className="px-2 py-0.5 rounded bg-primary-soft text-primary-dark font-mono text-[10px] font-bold">
                              OCR {Math.round(doc.ocrConfidence * 100)}%
                            </span>
                          </div>
                          <div className="font-mono text-[11px] text-ink-muted mt-1">
                            {doc.ocrExtractedText}
                          </div>
                          {doc.alertTitle && (
                            <div
                              className={`mt-1 text-[11px] font-bold flex items-center gap-1.5 ${
                                hasIssue ? 'text-saffron-dark' : 'text-verified'
                              }`}
                            >
                              {hasIssue ? (
                                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                              ) : (
                                <FileCheck2 className="w-3.5 h-3.5 shrink-0" />
                              )}
                              <span>{doc.alertTitle}</span>
                            </div>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleDocChecked(doc.id)}
                          className={`min-h-[38px] px-2.5 py-1 rounded-lg border text-[11px] font-bold inline-flex items-center gap-1.5 shrink-0 transition-colors ${
                            isChecked
                              ? 'bg-verified text-white border-verified'
                              : 'bg-white text-ink-muted border-border hover:border-primary'
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{isChecked ? 'Checked' : 'Mark OK'}</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </main>

            {/* RIGHT COLUMN (310px): Status Actions, Escalate to e-Mitra, Audit Toast */}
            <aside className="flex flex-col gap-3 min-h-0 relative">
              <div className="absolute -top-2.5 right-3 z-30">
                <CalloutPin num={3} />
              </div>

              {/* Status Action Buttons */}
              <div className="bg-white rounded-card border border-border shadow-card p-3.5 shrink-0">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-display text-sm font-extrabold text-ink">
                    Counter Workflow Status
                  </h3>
                  <span className="font-mono text-[10px] font-bold text-primary">
                    LIVE STATE
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {(['Submitted', 'In process', 'Ready'] as const).map((statusOption) => {
                    const active = operatorStatus === statusOption;
                    return (
                      <button
                        key={statusOption}
                        type="button"
                        onClick={() => setOperatorStatus(statusOption)}
                        className={`min-h-[44px] px-2 py-2 rounded-xl text-xs font-bold border-2 transition-all ${
                          active
                            ? statusOption === 'Ready'
                              ? 'bg-verified text-white border-verified shadow-sm'
                              : statusOption === 'In process'
                              ? 'bg-saffron text-white border-saffron-dark shadow-sm'
                              : 'bg-primary text-white border-primary-dark shadow-sm'
                            : 'bg-surface-warm text-ink-muted border-border hover:border-primary/40'
                        }`}
                      >
                        {statusOption}
                      </button>
                    );
                  })}
                </div>
                <p className="text-[11px] text-ink-muted mt-2">
                  Updates citizen tracker status only. Eligibility rules remain locked.
                </p>
              </div>

              {/* Saffron Escalate to e-Mitra / CSC Counter Card */}
              <div className="bg-saffron-soft rounded-card border-2 border-saffron p-3.5 shadow-card flex flex-col justify-between gap-2.5 shrink-0">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2 py-0.5 rounded bg-saffron text-white font-mono text-[10px] font-bold uppercase">
                      HUMAN HANDOFF
                    </span>
                    <span className="font-mono text-[10px] font-bold text-saffron-dark">
                      e-Mitra / CSC
                    </span>
                  </div>
                  <h3 className="font-display text-sm font-extrabold text-saffron-dark mt-2">
                    Escalate to e-Mitra / CSC Counter
                  </h3>
                  <p className="text-xs text-amber-950 mt-1 leading-snug">
                    Citizen requires Tehsil renewal for expired Income Certificate (valid till 31 Mar 2025 Synthetic) before Vidya Setu final submission.
                  </p>
                </div>

                <div className="rounded-lg bg-white/85 border border-saffron/30 p-2 text-[11px] font-mono text-ink">
                  Handoff Pack: Masked ID · Clause DEMO-VS-1.4 · Renewal Step #1
                </div>

                {escalatedSent && (
                  <div
                    role="status"
                    className="rounded-lg bg-verified-soft border border-verified/40 px-2.5 py-1.5 flex items-center gap-2 text-[11px] font-bold text-verified"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      Handoff slip dispatched to Jaipur Rural e-Mitra desk (SYN-SLIP-0419 · Masked)
                    </span>
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleSendHandoffSlip}
                  className={`min-h-[44px] w-full px-3 py-2 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors ${
                    escalatedSent
                      ? 'bg-verified text-white'
                      : 'bg-saffron text-white hover:bg-saffron-dark'
                  }`}
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>
                    {escalatedSent
                      ? 'Handoff Ticket Queued (Simulated)'
                      : 'Send Handoff Slip to e-Mitra'}
                  </span>
                </button>
              </div>

              {/* Live Audit Event Toast */}
              <div className="bg-primary-dark text-white rounded-card border border-primary p-3.5 shadow-card flex-1 flex flex-col justify-between min-h-0">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-amber-300">
                      <ShieldCheck className="w-4 h-4" />
                      <span>Audit Event Toast (Live)</span>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-white/15 font-mono text-[10px] font-bold">
                      SEQ #{latestAuditEntry.seq}
                    </span>
                  </div>

                  <div className="mt-2 font-mono text-[11px] text-cyan-100 leading-snug break-words">
                    {latestAuditEntry.action}
                  </div>
                  {!isShotMode && (
                    <div className="mt-1 font-mono text-[10px] text-amber-200/90">
                      {latestAuditEntry.actor} · {latestAuditEntry.actorType} · {latestAuditEntry.time}
                    </div>
                  )}
                  <div className="mt-1.5 text-[11px] text-cyan-200">
                    Current Counter Status:{' '}
                    <span className="font-bold text-white">{operatorStatus}</span>
                  </div>
                </div>

                <div className="mt-2.5 rounded-lg bg-black/30 border border-white/10 p-2 font-mono text-[10px] space-y-1">
                  <div className="flex items-center gap-1.5 text-emerald-300">
                    <Hash className="w-3 h-3 shrink-0" />
                    <span>payload: {latestAuditEntry.payloadHash}</span>
                  </div>
                  <div className="text-cyan-200/80 pl-4">
                    prev_hash: {latestAuditEntry.prevHash}
                  </div>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>

      <AnnotationLegend items={CALLOUTS} />
    </div>
  );
};
