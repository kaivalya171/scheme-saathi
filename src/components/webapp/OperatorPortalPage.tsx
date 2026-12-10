import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  AlertOctagon,
  CheckCircle2,
  ClipboardCheck,
  EyeOff,
  FileCheck2,
  Hash,
  Inbox,
  Link2,
  Link2Off,
  Lock,
  RefreshCw,
  Search,
  Send,
  ShieldAlert,
  ShieldCheck,
  UserCog,
} from 'lucide-react';
import { formatINR } from '../../engine/eligibilityEngine';
import {
  ApplicationStatus,
  AuditChainVerificationResult,
  SubmittedApplication,
  WebsiteDocument,
  useWebsite,
} from '../../state/websiteStore';
import { ActorChip, OutcomeBadge } from '../ui/Badges';

type PortalViewTab = 'split' | 'desk' | 'audit';
type QueueStatusFilter = 'All' | ApplicationStatus;

export const OperatorPortalPage: React.FC = () => {
  const {
    applications,
    documents,
    auditLog,
    updateApplicationStatus,
    toggleOperatorDocVerified,
    escalateApplicationToTehsil,
    verifyChain,
    simulateTamperOnRow,
    restoreChain,
  } = useWebsite();

  const [viewTab, setViewTab] = useState<PortalViewTab>('split');
  const [statusFilter, setStatusFilter] = useState<QueueStatusFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCaseId, setSelectedCaseId] = useState<string>(
    applications[0]?.caseId ?? ''
  );
  const prevAppCountRef = useRef(applications.length);

  const [escalationReason, setEscalationReason] = useState(
    'Requires Tehsil physical verification or document renewal before final disbursement.'
  );
  const [verificationResult, setVerificationResult] =
    useState<AuditChainVerificationResult | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);

  // Auto-select newest submitted application when a citizen submits from another tab
  useEffect(() => {
    if (applications.length > prevAppCountRef.current && applications[0]) {
      setSelectedCaseId(applications[0].caseId);
    }
    prevAppCountRef.current = applications.length;
  }, [applications]);

  const filteredApplications = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return applications.filter((app) => {
      if (statusFilter !== 'All' && app.status !== statusFilter) return false;
      if (!q) return true;
      return (
        app.caseId.toLowerCase().includes(q) ||
        app.referenceId.toLowerCase().includes(q) ||
        app.citizenName.toLowerCase().includes(q) ||
        app.schemeName.toLowerCase().includes(q) ||
        app.district.toLowerCase().includes(q)
      );
    });
  }, [applications, searchQuery, statusFilter]);

  const activeApp: SubmittedApplication | undefined = useMemo(() => {
    return (
      applications.find((a) => a.caseId === selectedCaseId) ??
      filteredApplications[0] ??
      applications[0]
    );
  }, [applications, filteredApplications, selectedCaseId]);

  const docsById = useMemo(() => {
    const map = new Map<string, WebsiteDocument>();
    for (const d of documents) {
      map.set(d.id, d);
    }
    return map;
  }, [documents]);

  const hasTamperedEntry = useMemo(
    () => auditLog.some((entry) => Boolean(entry.tampered)),
    [auditLog]
  );

  const runVerifyChain = async () => {
    setIsVerifying(true);
    try {
      const res = await verifyChain();
      setVerificationResult(res);
    } finally {
      setIsVerifying(false);
    }
  };

  useEffect(() => {
    void runVerifyChain();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auditLog]);

  const handleTestTamper = () => {
    const targetSeq = auditLog.length >= 3 ? auditLog[2].seq : auditLog[0]?.seq;
    simulateTamperOnRow(targetSeq);
  };

  const handleRestoreChain = () => {
    restoreChain();
  };

  const counts = useMemo(() => {
    return {
      total: applications.length,
      submitted: applications.filter((a) => a.status === 'Submitted').length,
      inProcess: applications.filter((a) => a.status === 'In process').length,
      ready: applications.filter((a) => a.status === 'Ready').length,
    };
  }, [applications]);

  const showDesk = viewTab === 'split' || viewTab === 'desk';
  const showAudit = viewTab === 'split' || viewTab === 'audit';

  return (
    <div className="space-y-5 min-w-0 overflow-x-hidden">
      {/* Privacy Masking Banner */}
      <div className="rounded-xl bg-saffron-soft border border-saffron/45 px-3.5 sm:px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-saffron-dark">
        <div className="flex items-start sm:items-center gap-2 text-xs sm:text-sm font-bold min-w-0">
          <EyeOff className="w-4 h-4 text-saffron shrink-0 mt-0.5 sm:mt-0" />
          <span className="break-words">
            Operator view: identifiers masked
            <span className="font-normal text-amber-950/85 hidden md:inline">
              {' '}· Aadhaar, bank account &amp; full phone numbers are redacted for CSC / e-Mitra counters
            </span>
          </span>
        </div>
        <span className="font-mono text-[11px] font-bold shrink-0">
          CSC / e-Mitra Counter (Simulated)
        </span>
      </div>

      {/* Console Header + Hairline KPI Strip */}
      <section className="bg-white rounded-card border border-border shadow-card overflow-hidden">
        <div className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-primary-dark text-white flex items-center justify-center shrink-0">
              <UserCog className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h1 className="font-display text-lg sm:text-2xl font-extrabold text-ink">
                e-Mitra / CSC Operator Desk (Simulated)
              </h1>
              <p className="text-xs text-ink-muted mt-0.5">
                Synced with Citizen Applications · Verify attached proofs, update counter status, escalate to Tehsil, and verify the SHA-256 audit log.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 sm:inline-flex rounded-lg bg-canvas p-0.5 border border-border w-full lg:w-auto shrink-0">
            {(
              [
                { id: 'split', label: 'All Views' },
                { id: 'desk', label: 'Counter Desk' },
                { id: 'audit', label: 'Audit Ledger' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setViewTab(tab.id)}
                className={`min-h-[40px] px-2.5 sm:px-3 py-1.5 rounded-md text-[11px] sm:text-xs font-bold transition-colors ${
                  viewTab === tab.id
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Hairline Summary Strip */}
        <div className="border-t border-border bg-surface-warm/50 grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-border">
          <div className="px-4 sm:px-5 py-3 flex items-baseline justify-between">
            <span className="text-xs font-medium text-ink-muted">Total Cases</span>
            <span className="font-display text-lg font-extrabold text-ink tabular-nums">
              {counts.total}
            </span>
          </div>
          <div className="px-4 sm:px-5 py-3 flex items-baseline justify-between">
            <span className="text-xs font-medium text-ink-muted">Submitted</span>
            <span className="font-display text-lg font-extrabold text-primary-dark tabular-nums">
              {counts.submitted}
            </span>
          </div>
          <div className="px-4 sm:px-5 py-3 flex items-baseline justify-between">
            <span className="text-xs font-medium text-saffron-dark">In Process</span>
            <span className="font-display text-lg font-extrabold text-saffron-dark tabular-nums">
              {counts.inProcess}
            </span>
          </div>
          <div className="px-4 sm:px-5 py-3 flex items-baseline justify-between">
            <span className="text-xs font-medium text-verified">Ready</span>
            <span className="font-display text-lg font-extrabold text-verified tabular-nums">
              {counts.ready}
            </span>
          </div>
        </div>
      </section>

      {/* SECTION 1: CSC COUNTER QUEUE & CASE WORKSPACE */}
      {showDesk && (
        <section className="grid grid-cols-1 lg:grid-cols-[330px_1fr] gap-5 items-start min-w-0">
          {/* Left: Live Applications Queue */}
          <aside className="bg-white rounded-card border border-border shadow-card overflow-hidden min-w-0">
            <div className="p-4 border-b border-border space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-base font-extrabold text-ink">
                  Applications Queue
                </h2>
                <span className="font-mono text-xs font-bold text-primary-dark">
                  {filteredApplications.length} cases
                </span>
              </div>

              <div className="relative">
                <Search className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search case ID, name, scheme..."
                  aria-label="Search operator queue"
                  className="w-full min-h-[44px] sm:min-h-[38px] pl-9 pr-3 py-2 rounded-lg border border-border bg-canvas text-xs text-ink focus:outline-none focus:border-primary"
                />
              </div>

              <div className="flex flex-wrap gap-1">
                {(['All', 'Submitted', 'In process', 'Ready'] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`min-h-[36px] px-2.5 py-1 rounded-md text-[11px] font-bold transition-colors ${
                      statusFilter === st
                        ? 'bg-primary text-white'
                        : 'bg-canvas text-ink-muted hover:text-ink'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="divide-y divide-border max-h-[420px] lg:max-h-[620px] overflow-y-auto scroll-touch">
              {filteredApplications.length === 0 ? (
                <div className="p-6 text-center text-xs text-ink-muted">
                  <Inbox className="w-6 h-6 mx-auto mb-2 text-ink-muted" />
                  No matching applications in queue.
                </div>
              ) : (
                filteredApplications.map((app) => {
                  const isActive = activeApp?.caseId === app.caseId;
                  return (
                    <button
                      key={app.caseId}
                      type="button"
                      onClick={() => setSelectedCaseId(app.caseId)}
                      className={`w-full text-left p-4 transition-colors border-l-4 ${
                        isActive
                          ? 'bg-primary-soft/55 border-l-primary'
                          : 'bg-white border-l-transparent hover:bg-surface-warm/60'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-bold text-primary-dark">
                          {app.caseId}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                            app.status === 'Ready'
                              ? 'bg-verified-soft text-verified'
                              : app.status === 'In process'
                              ? 'bg-saffron-soft text-saffron-dark'
                              : 'bg-slate-200 text-slate-700'
                          }`}
                        >
                          {app.status}
                        </span>
                      </div>

                      <div className="mt-1 flex items-baseline justify-between gap-2">
                        <span className="font-display font-bold text-sm text-ink truncate">
                          {app.citizenName}
                        </span>
                        <span className="font-mono text-[11px] text-ink-muted shrink-0">
                          {app.maskedId}
                        </span>
                      </div>

                      <div className="text-xs font-semibold text-primary-dark mt-0.5 truncate">
                        {app.schemeName}
                      </div>

                      <div className="text-[11px] text-ink-muted mt-0.5 truncate">
                        {app.district} · {app.submittedAt}
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </aside>

          {/* Right: Selected Application Inspection & Counter Actions */}
          <div className="bg-white rounded-card border border-border shadow-card p-4 sm:p-5 space-y-5 min-w-0">
            {!activeApp ? (
              <div className="py-12 text-center text-sm text-ink-muted">
                Select a citizen application from the queue to inspect documents and update counter status.
              </div>
            ) : (
              <>
                {/* Masked Citizen Header */}
                <div className="pb-4 border-b border-border flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-display text-base sm:text-lg font-extrabold text-ink">
                        {activeApp.citizenName} · Masked ID: {activeApp.maskedId}
                      </h2>
                      <span className="font-mono text-xs text-ink-muted">
                        Phone: +91 98XXX-XX312
                      </span>
                    </div>
                    <p className="text-xs text-ink-muted mt-1 break-words">
                      {activeApp.district} · {activeApp.ageCategory} · Income:{' '}
                      {activeApp.annualIncome !== null
                        ? `${formatINR(activeApp.annualIncome)}/yr (Synthetic)`
                        : 'Not declared'}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-ink-muted break-all">
                      <span>Ref: <strong className="text-ink">{activeApp.referenceId}</strong></span>
                      <span>Consent: {activeApp.consentToken} ({activeApp.consentMethod})</span>
                      <span>Key: {activeApp.idempotencyKey}</span>
                    </div>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between gap-1 shrink-0">
                    <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-primary-soft text-primary-dark">
                      {activeApp.caseId}
                    </span>
                    <div className="text-[11px] text-ink-muted">
                      Submitted: {activeApp.submittedAt}
                    </div>
                  </div>
                </div>

                {/* Locked Deterministic Rule Verdict */}
                <div className="space-y-3">
                  <div className="rounded-lg bg-primary-dark text-white px-3.5 sm:px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                    <div className="flex items-start sm:items-center gap-2 min-w-0">
                      <Lock className="w-4 h-4 text-amber-300 shrink-0 mt-0.5 sm:mt-0" />
                      <span>
                        Operators cannot change a rule verdict: decided by deterministic eligibility rules
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-amber-200 shrink-0">
                      VERDICT LOCKED
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-3.5 rounded-xl bg-verified-soft/35 border border-verified/30">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <OutcomeBadge outcome={activeApp.ruleOutcome} compact />
                        <span className="font-mono text-[11px] font-bold text-ink">
                          Clause {activeApp.clauseId}
                        </span>
                      </div>
                      <div className="font-display font-extrabold text-sm text-ink">
                        {activeApp.schemeName}
                      </div>
                      <div className="text-xs text-ink-muted mt-0.5">
                        Benefit: {activeApp.benefitSummary}
                      </div>
                    </div>
                    <div className="text-xs text-ink-muted sm:max-w-xs">
                      Rule status is read-only at the counter. Operators verify physical proofs and update counter workflow only.
                    </div>
                  </div>
                </div>

                {/* Attached Documents Verification Checklist */}
                <div className="pt-2 border-t border-border space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <ClipboardCheck className="w-4 h-4 text-primary shrink-0" />
                      <h3 className="font-display text-sm font-extrabold text-ink">
                        Attached Proofs ({activeApp.verifiedDocIds.length}/
                        {activeApp.attachedDocIds.length} verified)
                      </h3>
                    </div>
                    <span className="text-[11px] font-mono text-ink-muted">
                      Confirm counter document checks
                    </span>
                  </div>

                  <div className="divide-y divide-border border border-border rounded-xl overflow-hidden">
                    {activeApp.attachedDocIds.map((docId) => {
                      const doc = docsById.get(docId);
                      const isVerified = activeApp.verifiedDocIds.includes(docId);
                      if (!doc) {
                        return (
                          <div
                            key={docId}
                            className="p-3 bg-surface-warm/40 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5"
                          >
                            <span className="font-mono text-xs text-ink break-all">{docId}</span>
                            <button
                              type="button"
                              onClick={() => toggleOperatorDocVerified(activeApp.caseId, docId)}
                              className={`touch-target min-h-[44px] sm:min-h-[38px] w-full sm:w-auto px-3 py-1.5 rounded-lg border text-xs font-bold inline-flex items-center justify-center gap-1.5 ${
                                isVerified
                                  ? 'bg-verified text-white border-verified'
                                  : 'bg-white text-ink border-border hover:border-primary'
                              }`}
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>{isVerified ? 'Verified' : 'Verify Doc'}</span>
                            </button>
                          </div>
                        );
                      }

                      const hasIssue =
                        doc.status === 'expired' || doc.status === 'mismatch';
                      const sizeMb = (doc.fileSizeBytes / (1024 * 1024)).toFixed(2);

                      return (
                        <div
                          key={doc.id}
                          className={`p-3.5 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 ${
                            doc.status === 'expired'
                              ? 'bg-saffron-soft/35'
                              : doc.status === 'mismatch'
                              ? 'bg-conflict-soft/30'
                              : 'bg-white'
                          }`}
                        >
                          <div className="min-w-0 flex-1 space-y-1">
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                              <span className="font-display font-bold text-ink">
                                {doc.name.en}
                              </span>
                              <span className="text-ink-muted">· {doc.source}</span>
                              <span className="font-mono text-[11px] text-primary-dark">
                                OCR {Math.round(doc.ocrConfidence * 100)}%
                              </span>
                              <span className="font-mono text-[11px] text-ink-muted break-all">
                                ({doc.fileName}, {sizeMb} MB)
                              </span>
                            </div>
                            <div className="font-mono text-[11px] text-ink-muted break-words">
                              {doc.ocrExtractedText}
                            </div>
                            {doc.alertTitle && (
                              <div
                                className={`text-[11px] font-bold flex items-center gap-1.5 ${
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
                            onClick={() => toggleOperatorDocVerified(activeApp.caseId, doc.id)}
                            className={`touch-target min-h-[44px] sm:min-h-[38px] w-full sm:w-auto px-3 py-1.5 rounded-lg border text-xs font-bold inline-flex items-center justify-center gap-1.5 shrink-0 transition-colors ${
                              isVerified
                                ? 'bg-verified text-white border-verified'
                                : 'bg-white text-ink border-border hover:border-primary'
                            }`}
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>{isVerified ? 'Verified' : 'Verify Doc'}</span>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Counter Workflow Status + Escalate to Tehsil */}
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 pt-4 border-t border-border">
                  <div className="space-y-3 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-sm font-extrabold text-ink">
                        Counter Workflow Status
                      </h3>
                      <span className="font-mono text-[11px] font-bold text-primary">
                        Current: {activeApp.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      {(['Submitted', 'In process', 'Ready'] as const).map((statusOption) => {
                        const active = activeApp.status === statusOption;
                        return (
                          <button
                            key={statusOption}
                            type="button"
                            onClick={() =>
                              updateApplicationStatus(activeApp.caseId, statusOption)
                            }
                            className={`touch-target min-h-[44px] px-2 py-2 rounded-xl text-xs font-bold border-2 transition-colors ${
                              active
                                ? statusOption === 'Ready'
                                  ? 'bg-verified text-white border-verified'
                                  : statusOption === 'In process'
                                  ? 'bg-saffron text-white border-saffron-dark'
                                  : 'bg-primary text-white border-primary-dark'
                                : 'bg-surface-warm text-ink-muted border-border hover:border-primary/40 hover:text-ink'
                            }`}
                          >
                            {statusOption}
                          </button>
                        );
                      })}
                    </div>
                    <p className="text-[11px] text-ink-muted">
                      Syncs immediately with Citizen &ldquo;My Applications&rdquo; and appends a SHA-256 audit entry.
                    </p>
                  </div>

                  <div className="rounded-xl bg-saffron-soft/60 border border-saffron/45 p-4 space-y-2.5 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-sm font-extrabold text-saffron-dark">
                        Escalate to Tehsil Counter
                      </h3>
                      <span className="font-mono text-[10px] font-bold text-saffron-dark uppercase">
                        Human Handoff
                      </span>
                    </div>

                    {activeApp.escalatedToTehsil ? (
                      <div className="text-xs space-y-1">
                        <div className="font-bold text-verified flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                          <span>Escalated to Tehsil / District Welfare Counter</span>
                        </div>
                        <p className="text-ink-muted break-words">{activeApp.escalationNote}</p>
                      </div>
                    ) : (
                      <>
                        <input
                          type="text"
                          value={escalationReason}
                          onChange={(e) => setEscalationReason(e.target.value)}
                          aria-label="Tehsil escalation reason"
                          className="w-full min-h-[44px] px-3 py-2 rounded-lg bg-white border border-saffron/40 text-xs text-ink focus:outline-none focus:border-saffron-dark"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            escalateApplicationToTehsil(
                              activeApp.caseId,
                              escalationReason.trim() ||
                                'Escalated by e-Mitra counter operator for Tehsil verification.'
                            )
                          }
                          className="touch-target min-h-[44px] w-full px-3.5 py-2 rounded-xl bg-saffron text-white text-xs font-bold inline-flex items-center justify-center gap-2 hover:bg-saffron-dark transition-colors"
                        >
                          <Send className="w-3.5 h-3.5" />
                          <span>Escalate to Tehsil Counter</span>
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        </section>
      )}

      {/* SECTION 2: TAMPER-EVIDENT SHA-256 AUDIT LEDGER */}
      {showAudit && (
        <section className="bg-white rounded-card border border-border shadow-card overflow-hidden min-w-0">
          <div className="p-4 sm:p-5 border-b border-border flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex items-start sm:items-center gap-3 min-w-0">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0 ${
                  hasTamperedEntry || (verificationResult && !verificationResult.valid)
                    ? 'bg-conflict'
                    : 'bg-primary'
                }`}
              >
                {hasTamperedEntry || (verificationResult && !verificationResult.valid) ? (
                  <Link2Off className="w-5 h-5" />
                ) : (
                  <Link2 className="w-5 h-5" />
                )}
              </div>
              <div className="min-w-0">
                <h2 className="font-display text-base sm:text-lg font-extrabold text-ink">
                  Tamper-Evident SHA-256 Audit Ledger ({auditLog.length} entries)
                </h2>
                <p className="text-xs text-ink-muted mt-0.5">
                  Every intake parse, rule evaluation, consent token, document check, and operator update is hash-chained using Web Crypto SHA-256.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 w-full lg:w-auto shrink-0">
              <button
                type="button"
                onClick={runVerifyChain}
                disabled={isVerifying}
                className="touch-target min-h-[44px] w-full sm:w-auto px-4 py-2 rounded-xl bg-primary text-white text-xs font-bold inline-flex items-center justify-center gap-2 hover:bg-primary-dark transition-colors disabled:opacity-60"
              >
                <RefreshCw className={`w-4 h-4 ${isVerifying ? 'animate-spin' : ''}`} />
                <span>Verify Chain</span>
              </button>

              {!hasTamperedEntry ? (
                <button
                  type="button"
                  onClick={handleTestTamper}
                  className="touch-target min-h-[44px] w-full sm:w-auto px-4 py-2 rounded-xl bg-conflict-soft text-conflict border border-conflict/40 text-xs font-bold inline-flex items-center justify-center gap-2 hover:bg-conflict hover:text-white transition-colors"
                >
                  <ShieldAlert className="w-4 h-4" />
                  <span>Test Tamper Detection</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleRestoreChain}
                  className="touch-target min-h-[44px] w-full sm:w-auto px-4 py-2 rounded-xl bg-verified text-white text-xs font-bold inline-flex items-center justify-center gap-2 hover:bg-emerald-800 transition-colors"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Restore Chain</span>
                </button>
              )}
            </div>
          </div>

          {verificationResult && (
            <div
              role="status"
              className={`px-4 sm:px-5 py-3 border-b flex flex-wrap items-center justify-between gap-3 ${
                verificationResult.valid
                  ? 'bg-verified-soft border-verified/30 text-verified'
                  : 'bg-conflict-soft border-conflict/40 text-conflict'
              }`}
            >
              <div className="flex items-start sm:items-center gap-3 min-w-0">
                {verificationResult.valid ? (
                  <CheckCircle2 className="w-5 h-5 shrink-0 text-verified mt-0.5 sm:mt-0" />
                ) : (
                  <AlertOctagon className="w-5 h-5 shrink-0 text-conflict mt-0.5 sm:mt-0" />
                )}
                <div className="min-w-0">
                  <div className="font-display text-sm font-extrabold">
                    {verificationResult.valid
                      ? `Chain Verified: ${verificationResult.checkedCount} entries with intact SHA-256 links`
                      : `Chain Tampering Detected at Row #${verificationResult.brokenSeq}`}
                  </div>
                  <div className="text-xs text-ink font-medium mt-0.5 break-words">
                    {verificationResult.valid
                      ? 'Every prevHash link and SHA-256 payload digest matches from GENESIS (0x0000...) to latest entry.'
                      : verificationResult.reason}
                  </div>
                </div>
              </div>

              <span
                className={`px-3 py-1 rounded-full font-mono text-xs font-bold shrink-0 ${
                  verificationResult.valid
                    ? 'bg-verified text-white'
                    : 'bg-conflict text-white'
                }`}
              >
                {verificationResult.valid ? 'SHA-256 VERIFIED' : 'INTEGRITY FAILED'}
              </span>
            </div>
          )}

          {/* Horizontal scroll strictly scoped inside table container */}
          <div className="w-full max-w-full overflow-x-auto scroll-touch">
            <table className="w-full min-w-[740px] text-left border-collapse">
              <thead className="bg-surface-warm border-b border-border">
                <tr className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  <th className="py-2.5 px-4">seq</th>
                  <th className="py-2.5 px-3">time</th>
                  <th className="py-2.5 px-3">actor</th>
                  <th className="py-2.5 px-3">action</th>
                  <th className="py-2.5 px-3">payload_hash</th>
                  <th className="py-2.5 px-4">prev_hash</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border font-mono text-xs">
                {auditLog.map((entry) => {
                  const isBroken =
                    Boolean(entry.tampered) ||
                    (verificationResult !== null &&
                      !verificationResult.valid &&
                      verificationResult.brokenSeq === entry.seq);

                  const shortPayload = `${entry.payloadHash.slice(0, 10)}...${entry.payloadHash.slice(-6)}`;
                  const shortPrev =
                    entry.prevHash === `0x${'0'.repeat(64)}`
                      ? '0x0000...0000 (GENESIS)'
                      : `${entry.prevHash.slice(0, 10)}...${entry.prevHash.slice(-6)}`;

                  return (
                    <React.Fragment key={`${entry.seq}-${entry.timestamp}`}>
                      <tr
                        className={
                          isBroken
                            ? 'bg-conflict-soft border-l-4 border-l-conflict'
                            : 'hover:bg-canvas/50'
                        }
                      >
                        <td className="py-2.5 px-4 font-bold tabular-nums">
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded ${
                              isBroken
                                ? 'bg-conflict text-white'
                                : 'bg-canvas border border-border text-ink'
                            }`}
                          >
                            #{entry.seq}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 text-ink-muted tabular-nums whitespace-nowrap">
                          {entry.time}
                        </td>
                        <td className="py-2.5 px-3 font-sans whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            <ActorChip type={entry.actorType} label={entry.actorType} />
                            <span className="text-xs font-semibold text-ink">
                              {entry.actor}
                            </span>
                          </div>
                        </td>
                        <td className="py-2.5 px-3 text-ink font-medium max-w-md break-words">
                          {entry.action}
                        </td>
                        <td className="py-2.5 px-3 whitespace-nowrap" title={entry.payloadHash}>
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded font-semibold ${
                              isBroken
                                ? 'bg-conflict text-white'
                                : 'bg-primary-soft/70 text-primary-dark'
                            }`}
                          >
                            <Hash className="w-3 h-3 shrink-0" />
                            {shortPayload}
                          </span>
                        </td>
                        <td className="py-2.5 px-4 text-ink-muted whitespace-nowrap" title={entry.prevHash}>
                          {shortPrev}
                        </td>
                      </tr>

                      {isBroken && (
                        <tr className="bg-conflict text-white">
                          <td colSpan={6} className="px-4 py-2 font-sans text-xs">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex items-center gap-2 font-bold">
                                <AlertOctagon className="w-4 h-4 shrink-0" />
                                <span>
                                  TAMPER ALERT (SEQ #{entry.seq}):{' '}
                                  {entry.tamperReason ??
                                    'Computed SHA-256 digest does not match recorded payloadHash.'}
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={handleRestoreChain}
                                className="px-2.5 py-1 rounded bg-white text-conflict font-bold text-[11px] hover:bg-amber-50"
                              >
                                Restore Original Entry
                              </button>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
};
