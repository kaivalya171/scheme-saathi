import React, { useMemo, useState } from 'react';
import {
  AlertOctagon,
  ArrowRight,
  BellRing,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  FileCheck2,
  Printer,
  RefreshCw,
  ShieldCheck,
  Store,
  X,
} from 'lucide-react';
import { formatINR } from '../../engine/eligibilityEngine';
import { ApplicationStatus, SubmittedApplication, useWebsite } from '../../state/websiteStore';
import { OutcomeBadge } from '../ui/Badges';

export interface ApplicationsPageProps {
  onGoToFinder?: () => void;
  onGoToOperator?: () => void;
}

const STATUS_ORDER: ApplicationStatus[] = ['Submitted', 'In process', 'Ready'];

function statusBadgeClasses(status: ApplicationStatus): string {
  if (status === 'Ready') {
    return 'bg-verified text-white border-verified';
  }
  if (status === 'In process') {
    return 'bg-saffron text-white border-saffron-dark';
  }
  return 'bg-primary text-white border-primary-dark';
}

export const ApplicationsPage: React.FC<ApplicationsPageProps> = ({
  onGoToFinder,
  onGoToOperator,
}) => {
  const { applications, documents, language } = useWebsite();
  const [expandedTimelines, setExpandedTimelines] = useState<Record<string, boolean>>({});
  const [slipApp, setSlipApp] = useState<SubmittedApplication | null>(null);

  const counts = useMemo(() => {
    let submitted = 0;
    let inProcess = 0;
    let ready = 0;
    for (const app of applications) {
      if (app.status === 'Submitted') submitted += 1;
      else if (app.status === 'In process') inProcess += 1;
      else if (app.status === 'Ready') ready += 1;
    }
    return { total: applications.length, submitted, inProcess, ready };
  }, [applications]);

  const toggleTimeline = (caseId: string) => {
    setExpandedTimelines((prev) => ({ ...prev, [caseId]: !prev[caseId] }));
  };

  return (
    <div className="space-y-5 sm:space-y-6 min-w-0">
      {/* Editorial Header + Live KPI Strip */}
      <section className="rounded-sheet bg-white border border-border p-4 sm:p-6 shadow-card space-y-5 min-w-0">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="space-y-1 min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              Citizen Application Tracker · Live Sync With e-Mitra Desk
            </p>
            <h1 className="font-display font-bold text-xl sm:text-3xl text-ink leading-snug">
              My Applications &amp; Counter Slips
            </h1>
            <p className="text-sm text-ink-muted max-w-2xl">
              Check status updates as counter operators verify your papers. Print your e-Mitra Counter Slip before visiting the desk.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 shrink-0">
            {onGoToOperator && (
              <button
                type="button"
                onClick={onGoToOperator}
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl border border-primary/40 bg-primary-soft/60 text-primary-dark text-sm font-bold hover:bg-primary-soft transition-colors"
              >
                <Store className="w-4 h-4 shrink-0" />
                <span>Open e-Mitra Desk</span>
              </button>
            )}
            {onGoToFinder && (
              <button
                type="button"
                onClick={onGoToFinder}
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-primary hover:bg-primary-dark text-white text-sm font-display font-bold transition-colors"
              >
                <span>Check More Schemes</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            )}
          </div>
        </div>

        {/* Hairline KPI Strip: 2-col Mobile / 4-col Desktop */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-0 sm:divide-x sm:divide-border border-y border-border py-3">
          <div className="sm:px-3 py-1">
            <p className="text-xs font-semibold text-ink-muted">Total Submitted</p>
            <p className="font-display font-extrabold text-2xl text-ink tabular-nums mt-0.5">
              {counts.total}
            </p>
          </div>
          <div className="sm:px-3 py-1">
            <p className="text-xs font-semibold text-primary-dark">Submitted</p>
            <p className="font-display font-extrabold text-2xl text-primary-dark tabular-nums mt-0.5">
              {counts.submitted}
            </p>
          </div>
          <div className="sm:px-3 py-1">
            <p className="text-xs font-semibold text-saffron-dark">In Process</p>
            <p className="font-display font-extrabold text-2xl text-saffron-dark tabular-nums mt-0.5">
              {counts.inProcess}
            </p>
          </div>
          <div className="sm:px-3 py-1">
            <p className="text-xs font-semibold text-verified">Ready at Counter</p>
            <p className="font-display font-extrabold text-2xl text-verified tabular-nums mt-0.5">
              {counts.ready}
            </p>
          </div>
        </div>
      </section>

      {/* Applications List */}
      {applications.length === 0 ? (
        <section className="rounded-card bg-white border border-border p-6 sm:p-8 text-center space-y-3 shadow-card">
          <p className="font-display font-bold text-lg text-ink">
            No applications submitted yet
          </p>
          <p className="text-sm text-ink-muted max-w-md mx-auto">
            Find eligible schemes on Find Schemes and complete the Citizen Consent Gate to submit your first application.
          </p>
          {onGoToFinder && (
            <button
              type="button"
              onClick={onGoToFinder}
              className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-white font-display font-bold text-sm hover:bg-primary-dark"
            >
              <span>Go to Find Schemes</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </section>
      ) : (
        <section className="space-y-4">
          {applications.map((app) => {
            const currentIdx = STATUS_ORDER.indexOf(app.status);
            const timelineOpen = Boolean(expandedTimelines[app.caseId]);

            return (
              <article
                key={app.caseId}
                data-case-id={app.caseId}
                className="rounded-card bg-white border border-border p-4 sm:p-6 shadow-card space-y-4 min-w-0"
              >
                {/* Top Header Row */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-mono font-bold border ${statusBadgeClasses(
                          app.status
                        )}`}
                      >
                        Status: {app.status}
                      </span>
                      <OutcomeBadge outcome={app.ruleOutcome} compact />
                      <span className="text-xs font-mono font-medium text-ink-muted">
                        Clause {app.clauseId}
                      </span>
                    </div>

                    <h2 className="font-display font-bold text-lg sm:text-xl text-ink break-words">
                      {app.schemeName}
                    </h2>
                    <p className="text-xs sm:text-sm text-ink-muted break-words">
                      Applicant: <strong className="text-ink">{app.citizenName}</strong> (
                      <span className="font-mono">{app.maskedId}</span>) · {app.district} ·{' '}
                      <strong className="text-primary-dark">{app.benefitSummary}</strong>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSlipApp(app)}
                    className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-primary hover:bg-primary-dark text-white font-display font-bold text-sm shadow-sm transition-colors shrink-0"
                  >
                    <Printer className="w-4 h-4 shrink-0" />
                    <span>e-Mitra Counter Slip</span>
                  </button>
                </div>

                {/* Flat Hairline Metadata Row */}
                <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs border-y border-border/70 py-3">
                  <div className="min-w-0">
                    <dt className="text-ink-muted">Reference ID</dt>
                    <dd className="font-mono font-bold text-primary-dark mt-0.5 break-all">
                      {app.referenceId}
                    </dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="text-ink-muted">Case ID</dt>
                    <dd className="font-mono font-bold text-ink mt-0.5 break-all">
                      {app.caseId}
                    </dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="text-ink-muted">Consent Token</dt>
                    <dd className="font-mono font-semibold text-ink mt-0.5 break-all">
                      {app.consentToken} ({app.consentMethod.toUpperCase()})
                    </dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="text-ink-muted">Submitted</dt>
                    <dd className="font-semibold text-ink mt-0.5">{app.submittedAt}</dd>
                  </div>
                </dl>

                {/* 3-Step Counter Status Stepper */}
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-ink-muted">
                    <span>Check Status (Counter Progress)</span>
                    <span className="font-mono text-primary-dark">
                      {app.verifiedDocIds.length}/{app.attachedDocIds.length} docs verified
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {STATUS_ORDER.map((step, idx) => {
                      const reached = idx <= currentIdx;
                      const isCurrent = idx === currentIdx;
                      return (
                        <div
                          key={step}
                          className={`rounded-lg border px-3 py-2.5 flex items-center gap-2 text-xs font-bold transition-colors ${
                            isCurrent
                              ? step === 'Ready'
                                ? 'bg-verified-soft border-verified text-verified'
                                : 'bg-primary-soft border-primary text-primary-dark'
                              : reached
                              ? 'bg-verified-soft/45 border-verified/35 text-verified'
                              : 'bg-surface-warm/50 border-border text-ink-muted opacity-70'
                          }`}
                        >
                          {reached ? (
                            <CheckCircle2 className="w-4 h-4 shrink-0" />
                          ) : (
                            <Clock className="w-4 h-4 shrink-0" />
                          )}
                          <span>{step}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Escalation & Deadline Reminders */}
                {app.escalatedToTehsil && (
                  <div className="border-l-4 border-conflict bg-conflict-soft/60 px-3.5 py-2.5 flex items-start gap-2.5 text-xs text-conflict rounded-r-lg">
                    <AlertOctagon className="w-4 h-4 shrink-0 mt-0.5" />
                    <div className="break-words">
                      <strong>Escalated to Tehsil / District Welfare Counter:</strong>{' '}
                      {app.escalationNote || 'Manual supervisor review requested.'}
                    </div>
                  </div>
                )}

                {app.deadlineReminder && (
                  <div className="border-l-4 border-saffron bg-saffron-soft/75 px-3.5 py-2.5 flex items-start gap-2.5 text-xs text-saffron-dark rounded-r-lg">
                    <BellRing className="w-4 h-4 shrink-0 mt-0.5" />
                    <span className="break-words">
                      <strong>Reminder:</strong> {app.deadlineReminder}
                    </span>
                  </div>
                )}

                {/* Expandable Portal Handshake & Audit Timeline */}
                <div className="border-t border-border/70 pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => toggleTimeline(app.caseId)}
                    aria-expanded={timelineOpen}
                    className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-primary-dark"
                  >
                    {timelineOpen ? (
                      <ChevronUp className="w-4 h-4 shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 shrink-0" />
                    )}
                    <span>Submission History ({app.timeline.length} steps)</span>
                  </button>

                  <span className="text-[11px] font-mono text-ink-muted break-all">
                    Idempotency Key: {app.idempotencyKey}
                  </span>
                </div>

                {timelineOpen && (
                  <div className="divide-y divide-border/70 border border-border rounded-xl overflow-hidden">
                    {app.timeline.map((ev) => (
                      <div
                        key={ev.id}
                        className="px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-start justify-between gap-2 text-xs bg-surface-warm/40"
                      >
                        <div className="flex items-start gap-2.5 min-w-0">
                          {ev.state === 'error' ? (
                            <AlertOctagon className="w-4 h-4 text-conflict shrink-0 mt-0.5" />
                          ) : ev.state === 'retry' ? (
                            <RefreshCw className="w-4 h-4 text-saffron-dark shrink-0 mt-0.5" />
                          ) : ev.state === 'success' ? (
                            <CheckCircle2 className="w-4 h-4 text-verified shrink-0 mt-0.5" />
                          ) : (
                            <ShieldCheck className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          )}
                          <div className="min-w-0">
                            <p className="font-bold text-ink break-words">{ev.title}</p>
                            <p className="text-ink-muted mt-0.5 break-words">{ev.detail}</p>
                          </div>
                        </div>
                        <div className="sm:text-right shrink-0 pl-6 sm:pl-0">
                          <span className="font-mono text-[10px] font-semibold text-ink-muted inline-block sm:block mr-2 sm:mr-0">
                            {ev.badge}
                          </span>
                          <span className="font-mono text-[10px] text-ink-muted inline-block sm:block sm:mt-0.5">
                            {ev.time}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </section>
      )}

      {/* Printable e-Mitra Counter Slip Modal / Mobile Sheet */}
      {slipApp && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-ink/60 backdrop-blur-sm p-0 sm:p-6 overflow-y-auto print:static print:bg-white print:p-0"
          role="dialog"
          aria-modal="true"
          aria-labelledby="emitra-slip-title"
        >
          <div className="w-full max-w-xl rounded-t-2xl sm:rounded-sheet bg-white border-2 border-primary/40 shadow-elevated overflow-hidden flex flex-col max-h-[92vh] sm:my-auto print:max-h-none print:shadow-none print:border-ink">
            <div className="shrink-0 bg-primary text-white px-4 py-3.5 sm:px-5 sm:py-4 flex items-center justify-between gap-3 print:bg-white print:text-ink print:border-b print:border-ink">
              <div className="min-w-0">
                <p className="text-[11px] font-mono uppercase tracking-wider text-cyan-100 print:text-ink-muted">
                  SIMULATED PROTOTYPE · DEMO RECEIPT
                </p>
                <h2 id="emitra-slip-title" className="font-display font-bold text-base sm:text-lg">
                  e-Mitra Citizen Counter Slip
                </h2>
              </div>
              <div className="flex items-center gap-2 shrink-0 print:hidden">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white text-primary-dark font-bold text-xs hover:bg-cyan-50"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Slip</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSlipApp(null)}
                  aria-label="Close counter slip"
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg bg-white/15 hover:bg-white/25 text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 text-xs sm:text-sm pb-[calc(1rem+env(safe-area-inset-bottom))] sm:pb-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-dashed border-border">
                <div className="min-w-0">
                  <p className="text-xs text-ink-muted">Scheme Applied</p>
                  <p className="font-display font-bold text-base text-ink break-words">
                    {slipApp.schemeName}
                  </p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-mono font-bold border ${statusBadgeClasses(
                    slipApp.status
                  )}`}
                >
                  {slipApp.status}
                </span>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="min-w-0">
                  <dt className="text-ink-muted">GovPortal Reference ID</dt>
                  <dd className="font-mono font-bold text-primary-dark mt-0.5 break-all">
                    {slipApp.referenceId}
                  </dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-ink-muted">Case ID</dt>
                  <dd className="font-mono font-bold text-ink mt-0.5 break-all">
                    {slipApp.caseId}
                  </dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-ink-muted">Citizen Name</dt>
                  <dd className="font-semibold text-ink mt-0.5">{slipApp.citizenName}</dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-ink-muted">Masked ID</dt>
                  <dd className="font-mono font-semibold text-ink mt-0.5">{slipApp.maskedId}</dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-ink-muted">Location</dt>
                  <dd className="font-semibold text-ink mt-0.5">{slipApp.district}</dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-ink-muted">Declared Annual Income</dt>
                  <dd className="font-semibold text-ink tabular-nums mt-0.5">
                    {slipApp.annualIncome !== null
                      ? formatINR(slipApp.annualIncome)
                      : 'Not provided'}
                  </dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-ink-muted">Consent Token</dt>
                  <dd className="font-mono font-semibold text-ink mt-0.5 break-all">
                    {slipApp.consentToken} ({slipApp.consentMethod.toUpperCase()})
                  </dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-ink-muted">Rule Clause &amp; Verdict</dt>
                  <dd className="font-mono font-semibold text-verified mt-0.5 break-all">
                    {slipApp.clauseId} · {slipApp.ruleOutcome}
                  </dd>
                </div>
              </dl>

              <div className="border-t border-border pt-3 space-y-1.5">
                <p className="text-xs font-bold text-ink flex items-center gap-1.5">
                  <FileCheck2 className="w-4 h-4 text-primary shrink-0" />
                  <span>Attached Document Checklist</span>
                </p>
                <ul className="space-y-1.5 text-xs">
                  {slipApp.attachedDocIds.map((docId) => {
                    const doc = documents.find((d) => d.id === docId);
                    const verified = slipApp.verifiedDocIds.includes(docId);
                    return (
                      <li key={docId} className="flex items-center justify-between gap-2">
                        <span className="text-ink break-words">
                          {doc ? doc.name[language] : docId}
                        </span>
                        <span
                          className={`font-mono text-[11px] font-semibold shrink-0 ${
                            verified ? 'text-verified' : 'text-saffron-dark'
                          }`}
                        >
                          {verified ? 'Counter Verified' : 'Pending Counter Check'}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <p className="text-[11px] text-ink-muted leading-relaxed border-t border-border pt-3">
                Note: This is a simulated civic-service counter slip. Final benefit sanction rests solely with the competent Rajasthan department after physical/e-KYC verification. Never share unmasked Aadhaar OTPs.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
