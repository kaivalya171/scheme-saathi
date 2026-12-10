import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  FileCheck2,
  KeyRound,
  Loader2,
  Mic,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { EvaluatedSchemeResult, formatINR } from '../../engine/eligibilityEngine';
import { SubmittedApplication, useWebsite } from '../../state/websiteStore';
import { OutcomeBadge, ProvenanceChip } from '../ui/Badges';

export interface ApplyConsentModalProps {
  scheme: EvaluatedSchemeResult | null;
  onClose: () => void;
  onSubmitted?: (application: SubmittedApplication) => void;
}

type SubmissionStage = 'consent' | 'submitting' | 'done';

function formatFileSize(bytes: number): string {
  if (bytes >= 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export const ApplyConsentModal: React.FC<ApplyConsentModalProps> = ({
  scheme,
  onClose,
  onSubmitted,
}) => {
  const { language, profile, documents, submitApplication, speakText } = useWebsite();

  const [selectedDocIds, setSelectedDocIds] = useState<string[]>([]);
  const [simulate503Retry, setSimulate503Retry] = useState<boolean>(true);
  const [stage, setStage] = useState<SubmissionStage>('consent');
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [voiceListening, setVoiceListening] = useState<boolean>(false);
  const [voiceTranscript, setVoiceTranscript] = useState<string>('');
  const [submittedApp, setSubmittedApp] = useState<SubmittedApplication | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    if (!scheme) return;
    const defaultIds = documents
      .filter((d) => d.status !== 'expired')
      .map((d) => d.id);
    setSelectedDocIds(defaultIds.length > 0 ? defaultIds : documents.map((d) => d.id));
    setStage('consent');
    setActiveStepIndex(0);
    setVoiceListening(false);
    setVoiceTranscript('');
    setSubmittedApp(null);
    setSubmitError(null);
  }, [scheme, documents]);

  useEffect(() => {
    if (!scheme) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && stage !== 'submitting') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [scheme, stage, onClose]);

  const tokenPreview = useMemo(() => {
    if (!scheme) return 'CNS-DEMO-OK';
    const suffix = scheme.id.slice(0, 4).toUpperCase();
    return `CNS-${suffix}-SINGLE-USE`;
  }, [scheme]);

  if (!scheme) return null;

  const toggleDoc = (docId: string) => {
    setSelectedDocIds((prev) =>
      prev.includes(docId) ? prev.filter((id) => id !== docId) : [...prev, docId]
    );
  };

  const hasExpiredSelected = documents.some(
    (d) => selectedDocIds.includes(d.id) && d.status === 'expired'
  );
  const hasOversizedSelected = documents.some(
    (d) => selectedDocIds.includes(d.id) && d.needsCompression
  );

  const runSubmission = async (method: 'tap' | 'voice') => {
    setSubmitError(null);
    setStage('submitting');
    setActiveStepIndex(1);

    try {
      await new Promise((r) => setTimeout(r, 320));
      setActiveStepIndex(2);

      if (simulate503Retry) {
        await new Promise((r) => setTimeout(r, 420));
        setActiveStepIndex(3);
        await new Promise((r) => setTimeout(r, 380));
      }

      const app = await submitApplication({
        schemeId: scheme.id,
        consentMethod: method,
        simulate503Retry,
        attachedDocIds: selectedDocIds,
      });

      setActiveStepIndex(4);
      setSubmittedApp(app);
      setStage('done');

      speakText(
        language === 'hi'
          ? `आवेदन सफलतापूर्वक दर्ज हो गया। संदर्भ संख्या ${app.referenceId} है।`
          : `Application submitted to simulated GovPortal. Reference ID is ${app.referenceId}.`
      );
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'Unable to complete simulated submission.'
      );
      setStage('consent');
    }
  };

  const handleVoiceConsent = () => {
    if (voiceListening || stage !== 'consent') return;
    setVoiceListening(true);
    setVoiceTranscript('');

    type SpeechRecognitionCtor = new () => {
      lang: string;
      interimResults: boolean;
      maxAlternatives: number;
      onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
      onerror: (() => void) | null;
      onend: (() => void) | null;
      start: () => void;
    };

    const win = window as unknown as {
      SpeechRecognition?: SpeechRecognitionCtor;
      webkitSpeechRecognition?: SpeechRecognitionCtor;
    };
    const Recognition = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (Recognition) {
      try {
        const rec = new Recognition();
        rec.lang = language === 'hi' ? 'hi-IN' : 'en-IN';
        rec.interimResults = false;
        rec.maxAlternatives = 1;
        let handled = false;
        const timer = window.setTimeout(() => {
          if (!handled) {
            handled = true;
            setVoiceListening(false);
            setVoiceTranscript('"Haan, main sahmat hoon, bhej do" (Voice fallback)');
            void runSubmission('voice');
          }
        }, 1400);

        rec.onresult = (event) => {
          if (handled) return;
          handled = true;
          window.clearTimeout(timer);
          const spoken = event.results?.[0]?.[0]?.transcript || 'Haan, bhej do';
          setVoiceListening(false);
          setVoiceTranscript(`"${spoken}"`);
          void runSubmission('voice');
        };
        rec.onerror = () => {
          if (handled) return;
          handled = true;
          window.clearTimeout(timer);
          setVoiceListening(false);
          setVoiceTranscript('"Haan, main sahmat hoon, bhej do" (Simulated voice consent)');
          void runSubmission('voice');
        };
        rec.start();
        return;
      } catch {
        // fall through to simulated voice confirmation
      }
    }

    window.setTimeout(() => {
      setVoiceListening(false);
      setVoiceTranscript('"Haan, main sahmat hoon, bhej do" (Simulated voice consent)');
      void runSubmission('voice');
    }, 550);
  };

  const progressSteps = simulate503Retry
    ? [
        {
          idx: 1,
          title: 'Issuing Purpose-Limited Consent Token',
          detail: `${tokenPreview} · Scope: ${scheme.id}`,
        },
        {
          idx: 2,
          title: '503 Service Unavailable: GovPortal (Simulated)',
          detail: 'Transient gateway timeout detected. Preparing safe idempotent retry.',
        },
        {
          idx: 3,
          title: 'Idempotent Retry (Same Key, Zero Duplicate)',
          detail: 'Replaying signed payload with deterministic idempotency key.',
        },
        {
          idx: 4,
          title: 'Verified Receipt & SHA-256 Audit Entry Recorded',
          detail: 'Synced to My Applications and e-Mitra Desk.',
        },
      ]
    : [
        {
          idx: 1,
          title: 'Issuing Purpose-Limited Consent Token',
          detail: `${tokenPreview} · Scope: ${scheme.id}`,
        },
        {
          idx: 2,
          title: 'Connecting to GovPortal (Simulated)',
          detail: 'Transmitting masked profile fields and attached document hashes.',
        },
        {
          idx: 4,
          title: 'Verified Receipt & SHA-256 Audit Entry Recorded',
          detail: 'Synced to My Applications and e-Mitra Desk.',
        },
      ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-ink/60 backdrop-blur-sm p-0 sm:p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="consent-modal-title"
    >
      <div className="relative w-full max-w-2xl rounded-t-2xl sm:rounded-2xl bg-white border border-border shadow-elevated overflow-hidden flex flex-col max-h-[92vh] sm:my-auto">
        {/* Top Civic Header */}
        <div className="shrink-0 bg-primary text-white px-4 py-3.5 sm:px-5 sm:py-4 flex items-start justify-between gap-3">
          <div className="min-w-0 space-y-1">
            <p className="text-xs font-semibold text-cyan-100 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span>Citizen Consent Gate · Simulated Portal</span>
            </p>
            <h2
              id="consent-modal-title"
              className="font-display font-bold text-base sm:text-xl leading-snug break-words"
            >
              {scheme.name}
            </h2>
            <p className="text-xs sm:text-sm text-cyan-100 break-words">
              {scheme.department} · Benefit: {scheme.benefitSummary}
            </p>
          </div>
          {stage !== 'submitting' && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close consent modal"
              className="min-w-[44px] min-h-[44px] shrink-0 flex items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Scrollable Sheet Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 bg-white">
          {stage === 'consent' && (
            <div className="divide-y divide-border/80 space-y-5">
              {/* Verdict, Destination & Token Overview */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <OutcomeBadge outcome={scheme.outcome} />
                  <span className="text-xs font-medium text-ink-muted">
                    {scheme.statusLine}
                  </span>
                </div>
                <ProvenanceChip provenance={scheme.provenance} />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
                  <div className="min-w-0">
                    <span className="font-semibold uppercase tracking-wider text-ink-muted block">
                      Destination Portal
                    </span>
                    <span className="font-display font-bold text-sm text-primary-dark mt-0.5 block">
                      GovPortal (Simulated)
                    </span>
                    <span className="text-ink-muted">
                      Only masked ID and checked documents are shared.
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="font-semibold uppercase tracking-wider text-ink-muted flex items-center gap-1">
                      <KeyRound className="w-3.5 h-3.5 text-primary shrink-0" />
                      <span>Consent Token Preview</span>
                    </span>
                    <span className="font-mono font-bold text-sm text-ink mt-0.5 block break-all">
                      {tokenPreview}
                    </span>
                    <span className="text-ink-muted">
                      Single-use key prevents duplicate submissions.
                    </span>
                  </div>
                </div>
              </div>

              {/* Exact Profile Fields Being Shared */}
              <div className="pt-4 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display font-bold text-sm text-ink">
                    Details Sent With This Application
                  </h3>
                  <span className="text-xs font-mono text-verified font-semibold shrink-0">
                    Aadhaar Masked
                  </span>
                </div>
                <dl className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2.5 text-xs bg-surface-warm/70 rounded-xl px-3.5 py-3 border border-border/70">
                  <div className="min-w-0">
                    <dt className="text-ink-muted">Applicant</dt>
                    <dd className="font-semibold text-ink mt-0.5 break-words">{profile.name}</dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="text-ink-muted">Masked ID</dt>
                    <dd className="font-mono font-semibold text-ink mt-0.5 break-all">
                      {profile.maskedId}
                    </dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="text-ink-muted">Location</dt>
                    <dd className="font-semibold text-ink mt-0.5 break-words">
                      {profile.district}, {profile.state}
                    </dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="text-ink-muted">Occupation</dt>
                    <dd className="font-semibold text-ink capitalize mt-0.5">
                      {profile.occupation}
                    </dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="text-ink-muted">Annual Income</dt>
                    <dd className="font-semibold text-ink tabular-nums mt-0.5">
                      {profile.annualIncome !== null
                        ? `${formatINR(profile.annualIncome)} / yr`
                        : 'Not set'}
                    </dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="text-ink-muted">Land / Household</dt>
                    <dd className="font-semibold text-ink mt-0.5">
                      {profile.landHectares !== null ? `${profile.landHectares} ha` : 'Not set'} ·{' '}
                      {profile.hasDaughterInCollege ? 'Daughter in college' : profile.category}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Document Provenance Checklist */}
              <div className="pt-4 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display font-bold text-sm text-ink flex items-center gap-1.5">
                    <FileCheck2 className="w-4 h-4 text-primary shrink-0" />
                    <span>Documents to Attach ({selectedDocIds.length} selected)</span>
                  </h3>
                  <span className="text-xs text-ink-muted">
                    Needed: {scheme.requiredDocs.join(', ')}
                  </span>
                </div>

                <div className="divide-y divide-border/70 border border-border rounded-xl overflow-hidden">
                  {documents.map((doc) => {
                    const checked = selectedDocIds.includes(doc.id);
                    const isExpired = doc.status === 'expired';
                    return (
                      <label
                        key={doc.id}
                        className={`flex items-center gap-3 px-3.5 py-2.5 min-h-[48px] cursor-pointer transition-colors ${
                          checked ? 'bg-primary-soft/25' : 'bg-white hover:bg-surface-warm/50'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleDoc(doc.id)}
                          className="h-5 w-5 rounded border-border text-primary focus:ring-primary shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-1.5">
                            <span className="text-xs sm:text-sm font-semibold text-ink break-words">
                              {doc.name[language]}
                            </span>
                            <span
                              className={`text-[11px] font-semibold uppercase ${
                                isExpired
                                  ? 'text-saffron-dark'
                                  : doc.status === 'mismatch'
                                  ? 'text-conflict'
                                  : 'text-verified'
                              }`}
                            >
                              {doc.status}
                            </span>
                          </div>
                          <p className="text-[11px] text-ink-muted mt-0.5 break-all">
                            {doc.source} · {doc.fileName} ({formatFileSize(doc.fileSizeBytes)})
                          </p>
                        </div>
                      </label>
                    );
                  })}
                </div>

                {(hasExpiredSelected || hasOversizedSelected) && (
                  <div className="rounded-xl bg-saffron-soft border border-saffron/40 px-3.5 py-2.5 flex items-start gap-2 text-xs text-saffron-dark">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>
                      {hasExpiredSelected
                        ? 'An attached certificate is marked EXPIRED. You can still submit for counter review or renew it in Documents first.'
                        : 'An attached PDF exceeds 2 MB. Consider compressing it in Documents.'}
                    </span>
                  </div>
                )}
              </div>

              {/* 503 Recovery Option & Voice/Error Notices */}
              <div className="pt-4 space-y-3">
                <label className="flex items-center justify-between gap-3 min-h-[44px] py-1 cursor-pointer">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-ink">
                      Test Portal 503 Retry Recovery
                    </p>
                    <p className="text-[11px] text-ink-muted">
                      Simulates a temporary GovPortal outage and safe retry with zero duplicate submission.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={simulate503Retry}
                    onChange={(e) => setSimulate503Retry(e.target.checked)}
                    className="h-5 w-5 rounded border-border text-primary focus:ring-primary shrink-0"
                  />
                </label>

                {voiceTranscript && (
                  <div className="rounded-xl bg-llm-soft border border-llm/30 px-3.5 py-2 text-xs text-llm font-medium flex items-center gap-2">
                    <Sparkles className="w-4 h-4 shrink-0" />
                    <span>Voice consent captured: {voiceTranscript}</span>
                  </div>
                )}

                {submitError && (
                  <div className="rounded-xl bg-conflict-soft border border-conflict/40 px-3.5 py-2 text-xs text-conflict font-medium">
                    {submitError}
                  </div>
                )}
              </div>
            </div>
          )}

          {stage === 'submitting' && (
            <div className="space-y-4 py-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-soft text-primary flex items-center justify-center shrink-0">
                  <Loader2 className="w-5 h-5 animate-spin" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-ink">
                    Submitting to GovPortal (Simulated)...
                  </h3>
                  <p className="text-xs text-ink-muted">
                    Safe idempotent submission in progress. Please wait.
                  </p>
                </div>
              </div>

              <div className="divide-y divide-border/70 border border-border rounded-xl overflow-hidden">
                {progressSteps.map((step) => {
                  const completed = activeStepIndex > step.idx;
                  const current = activeStepIndex === step.idx;
                  const is503 = step.idx === 2 && simulate503Retry;
                  return (
                    <div
                      key={step.idx}
                      className={`px-4 py-3 flex items-start gap-3 transition-colors ${
                        current
                          ? is503
                            ? 'bg-conflict-soft/75'
                            : 'bg-primary-soft/50'
                          : completed
                          ? 'bg-verified-soft/50'
                          : 'bg-white opacity-60'
                      }`}
                    >
                      <div className="mt-0.5">
                        {completed ? (
                          <CheckCircle2 className="w-4 h-4 text-verified" />
                        ) : current ? (
                          is503 ? (
                            <AlertTriangle className="w-4 h-4 text-conflict" />
                          ) : (
                            <RefreshCw className="w-4 h-4 text-primary animate-spin" />
                          )
                        ) : (
                          <div className="w-4 h-4 rounded-full border-2 border-border" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs sm:text-sm font-bold text-ink">{step.title}</p>
                        <p className="text-xs text-ink-muted mt-0.5">{step.detail}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {stage === 'done' && submittedApp && (
            <div className="space-y-4 py-1">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-verified-soft text-verified flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <span className="inline-block text-xs font-mono font-semibold uppercase tracking-wide text-verified">
                    Submitted to GovPortal (Simulated)
                  </span>
                  <h3 className="font-display font-bold text-lg text-ink mt-0.5">
                    Application Receipt Recorded
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-muted mt-0.5">
                    Your application is now visible in My Applications and on the e-Mitra Desk.
                  </p>
                </div>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-xs border-y border-border py-3.5">
                <div className="min-w-0">
                  <dt className="text-ink-muted">Reference ID (Synthetic)</dt>
                  <dd className="font-mono font-bold text-sm text-primary-dark mt-0.5 break-all">
                    {submittedApp.referenceId}
                  </dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-ink-muted">Case ID</dt>
                  <dd className="font-mono font-bold text-sm text-ink mt-0.5 break-all">
                    {submittedApp.caseId}
                  </dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-ink-muted">Signed Consent Token</dt>
                  <dd className="font-mono font-semibold text-ink mt-0.5 break-all">
                    {submittedApp.consentToken} ({submittedApp.consentMethod.toUpperCase()})
                  </dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-ink-muted">Idempotency Key</dt>
                  <dd className="font-mono font-semibold text-ink mt-0.5 break-all">
                    {submittedApp.idempotencyKey}
                  </dd>
                </div>
              </dl>
            </div>
          )}
        </div>

        {/* Sticky Bottom Approval Footer */}
        {stage === 'consent' && (
          <div className="shrink-0 border-t border-border bg-white/95 backdrop-blur px-4 py-3 sm:px-6 sm:py-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] sm:pb-4">
            <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto min-h-[44px] px-4 py-2.5 rounded-xl border border-border bg-white text-ink font-semibold text-sm hover:bg-surface-warm transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleVoiceConsent}
                disabled={voiceListening}
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border-2 border-llm bg-llm-soft text-llm font-semibold text-sm hover:bg-llm hover:text-white transition-colors disabled:opacity-60"
              >
                <Mic className={`w-4 h-4 ${voiceListening ? 'animate-pulse' : ''}`} />
                <span>
                  {voiceListening ? 'Listening ("Haan, bhej do")...' : 'Approve by Voice'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => void runSubmission('tap')}
                className="w-full sm:w-auto min-h-[48px] sm:min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-verified text-white font-display font-bold text-sm shadow-sm hover:bg-[#0d5832] transition-colors"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Approve &amp; Submit</span>
              </button>
            </div>
          </div>
        )}

        {stage === 'done' && submittedApp && (
          <div className="shrink-0 border-t border-border bg-white/95 backdrop-blur px-4 py-3 sm:px-6 sm:py-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] sm:pb-4">
            <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto min-h-[44px] px-4 py-2.5 rounded-xl border border-border bg-white text-ink font-semibold text-sm hover:bg-surface-warm transition-colors"
              >
                Stay on Find Schemes
              </button>
              <button
                type="button"
                onClick={() => {
                  onSubmitted?.(submittedApp);
                  onClose();
                }}
                className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-xl bg-primary text-white font-display font-bold text-sm hover:bg-primary-dark transition-colors"
              >
                View in My Applications
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
