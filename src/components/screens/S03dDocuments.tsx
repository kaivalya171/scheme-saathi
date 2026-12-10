import React, { useEffect, useState } from 'react';
import {
  FileCheck2,
  AlertTriangle,
  Upload,
  CloudOff,
  CheckCircle2,
  Pencil,
  Minimize2,
  ArrowRight,
  RefreshCw,
  Loader2,
  Store,
} from 'lucide-react';
import { PrototypeRibbon } from '../ui/PrototypeRibbon';
import { ActorChip, SyntheticChip } from '../ui/Badges';
import { CalloutPin } from '../ui/CalloutPin';
import { useScenario } from '../../state/scenarioStore';
import { DOCUMENTS_LIST } from '../../fixtures/citizenFlow';
import { CitizenScreenProps } from './S03aVoiceIntake';

export const S03dDocuments: React.FC<CitizenScreenProps> = ({ onNavigateStep }) => {
  const { toggles, setToggle, language, isShotMode, appendAuditEvent } = useScenario();
  const [sourceMode, setSourceMode] = useState<'digilocker' | 'device'>('digilocker');
  const [ocrName, setOcrName] = useState('Ramesh Kr.');
  const [editingOcr, setEditingOcr] = useState(false);
  const [draftOcr, setDraftOcr] = useState('Ramesh Kr.');
  const [digilockerLoading, setDigilockerLoading] = useState(false);
  const [digilockerSynced, setDigilockerSynced] = useState(false);
  const [emitraRenewed, setEmitraRenewed] = useState(false);

  const isOcrResolved = ocrName.trim().toLowerCase() === 'ramesh kumar';
  const checksDone = isShotMode
    ? isOcrResolved
      ? 4
      : 3
    : 2 + (!toggles.certExpired ? 1 : 0) + (isOcrResolved ? 1 : 0);
  const progressPct = (checksDone / 4) * 100;

  useEffect(() => {
    if (!digilockerLoading || isShotMode) return;
    const timer = window.setTimeout(() => {
      setDigilockerLoading(false);
      if (toggles.digilockerFail) {
        setDigilockerSynced(false);
        setSourceMode('device');
        appendAuditEvent(
          'Document Agent',
          'LLM',
          'DIGILOCKER_HTTP_504_FALLBACK_DEVICE_UPLOAD'
        );
      } else {
        setDigilockerSynced(true);
        setSourceMode('digilocker');
        appendAuditEvent(
          'Document Agent',
          'LLM',
          'DIGILOCKER_EKYC_FETCHED (XXXX-XXXX-4471 masked)'
        );
      }
    }, 700);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [digilockerLoading, isShotMode, toggles.digilockerFail]);

  const handleDigilockerClick = () => {
    if (isShotMode) {
      setSourceMode('digilocker');
      setToggle('digilockerFail', !toggles.digilockerFail);
      return;
    }
    if (digilockerLoading) return;
    setSourceMode('digilocker');
    setDigilockerSynced(false);
    setDigilockerLoading(true);
  };

  const handleRenewAtEmitra = () => {
    if (isShotMode || !toggles.certExpired) return;
    setEmitraRenewed(true);
    setToggle('certExpired', false);
    appendAuditEvent(
      'Citizen (Ramesh K.)',
      'HUMAN',
      'INCOME_CERT_EMITRA_RENEWED'
    );
  };

  const handleSaveOcr = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draftOcr.trim();
    if (cleaned) {
      setOcrName(cleaned);
      if (!isShotMode) {
        appendAuditEvent(
          'Document Agent',
          'LLM',
          `OCR_TEXT_CORRECTED ("${cleaned}" verified)`
        );
      }
    }
    setEditingOcr(false);
  };

  // Reorder so expired income cert is #1 when certExpired is true
  const orderedDocs = toggles.certExpired
    ? [
        ...DOCUMENTS_LIST.filter((d) => d.id === 'doc-income'),
        ...DOCUMENTS_LIST.filter((d) => d.id !== 'doc-income'),
      ]
    : [
        ...DOCUMENTS_LIST.filter((d) => d.id !== 'doc-income'),
        ...DOCUMENTS_LIST.filter((d) => d.id === 'doc-income'),
      ];

  return (
    <div className="flex-1 flex flex-col h-full bg-canvas text-ink overflow-hidden">
      <PrototypeRibbon compact rightTag="Doc Pre-Audit" />

      {/* Rich Header */}
      <header className="bg-primary text-white px-3.5 py-2.5 shrink-0 shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h1 className="font-display font-bold text-[15px] leading-tight">
              Document Pre-Audit
            </h1>
            <p className="text-[11px] text-cyan-100 mt-0.5">
              Vidya Setu Girls College Grant (DEMO)
            </p>
          </div>
          <SyntheticChip label="OCR PRE-CHECK" />
        </div>

        <div className="mt-2 flex items-center justify-between gap-2">
          <ActorChip type="LLM" label="Document Agent (Vision/OCR)" />
          <span className="font-mono text-[11px] font-bold text-amber-200 tabular-nums">
            {checksDone}/4 Checks Run
          </span>
        </div>

        {/* Checklist Progress Bar */}
        <div className="mt-1.5 h-1.5 w-full rounded-full bg-primary-dark overflow-hidden">
          <div
            className="h-full bg-saffron rounded-full transition-all"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </header>

      {/* Scrollable Main Content */}
      <main className="flex-1 overflow-y-auto px-3 py-2 space-y-2">
        {/* Source Chooser Strip */}
        <section className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={handleDigilockerClick}
            disabled={!isShotMode && digilockerLoading}
            className={`min-h-[44px] px-2.5 py-1.5 rounded-xl border-2 text-[11px] font-bold flex items-center justify-center gap-1.5 transition-colors disabled:opacity-75 ${
              toggles.digilockerFail && !digilockerLoading
                ? 'bg-conflict-soft border-conflict text-conflict'
                : sourceMode === 'digilocker'
                ? 'bg-primary-soft border-primary text-primary-dark'
                : 'bg-white border-border text-ink'
            }`}
          >
            {!isShotMode && digilockerLoading ? (
              <Loader2 className="w-3.5 h-3.5 shrink-0 animate-spin" />
            ) : (
              <FileCheck2 className="w-3.5 h-3.5 shrink-0" />
            )}
            <span className="truncate">
              {!isShotMode && digilockerLoading ? 'Fetching e-KYC...' : 'DigiLocker (Simulated)'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setSourceMode('device');
              setDigilockerLoading(false);
              setDigilockerSynced(false);
              setToggle('digilockerFail', false);
            }}
            className={`min-h-[44px] px-2.5 py-1.5 rounded-xl border-2 text-[11px] font-bold flex items-center justify-center gap-1.5 transition-colors ${
              sourceMode === 'device' || (toggles.digilockerFail && !digilockerLoading)
                ? 'bg-primary text-white border-primary-dark'
                : 'bg-white border-border text-ink hover:bg-surface-warm'
            }`}
          >
            <Upload className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Upload from device</span>
          </button>
        </section>

        {/* Live DigiLocker Fetch Spinner */}
        {!isShotMode && digilockerLoading && (
          <div
            role="status"
            className="rounded-xl bg-primary-soft border-2 border-primary px-3 py-2 flex items-center gap-2 text-primary-dark"
          >
            <Loader2 className="w-4 h-4 shrink-0 animate-spin text-primary" />
            <p className="text-[11px] font-bold leading-snug">
              Fetching masked e-KYC from DigiLocker...
            </p>
          </div>
        )}

        {/* Live DigiLocker Success Banner */}
        {!isShotMode && !digilockerLoading && digilockerSynced && !toggles.digilockerFail && (
          <div
            role="status"
            className="rounded-xl bg-verified-soft border border-verified/40 px-3 py-2 flex items-center gap-2 text-verified"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <p className="text-[11px] font-bold leading-snug">
              Masked e-KYC synced from DigiLocker (XXXX-XXXX-4471 · Synthetic)
            </p>
          </div>
        )}

        {/* DigiLocker Fallback Banner */}
        {toggles.digilockerFail && (isShotMode || !digilockerLoading) && (
          <div className="rounded-xl bg-conflict-soft border-2 border-conflict px-3 py-2 flex items-start gap-2 text-conflict">
            <CloudOff className="w-4 h-4 shrink-0 mt-0.5" />
            <p className="text-[11px] font-bold leading-snug">
              {isShotMode
                ? 'DigiLocker (Simulated) unreachable — automatically fell back to Device Upload'
                : 'HTTP 504 · DigiLocker (Simulated) unreachable — automatically fell back to Device Upload'}
            </p>
          </div>
        )}

        {/* Live e-Mitra Renewal Confirmation Banner */}
        {!isShotMode && emitraRenewed && !toggles.certExpired && (
          <div
            role="status"
            className="rounded-xl bg-verified-soft border border-verified/40 px-3 py-2 flex items-center gap-2 text-verified"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <p className="text-[11px] font-bold leading-snug">
              Income Certificate renewed at e-Mitra (Synthetic) · Valid 12 months
            </p>
          </div>
        )}

        {/* Re-plan Alert Card when certExpired is true */}
        {toggles.certExpired && (
          <section className="relative rounded-card bg-saffron-soft border-2 border-saffron px-3 py-2 shadow-card">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2">
                <RefreshCw className="w-4 h-4 text-saffron-dark shrink-0 mt-0.5" />
                <div>
                  <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-saffron-dark">
                    Agent Re-Plan Triggered
                  </div>
                  <p className="text-[11.5px] font-bold text-ink leading-snug mt-0.5">
                    Re-plan triggered: Income Certificate EXPIRED → Inserted Step #1: Renew at e-Mitra
                  </p>
                </div>
              </div>
              <CalloutPin num={1} />
            </div>
          </section>
        )}

        {/* Document Checklist */}
        <section className="space-y-2">
          {orderedDocs.map((doc, idx) => {
            const isIncome = doc.id === 'doc-income';
            const isAdmission = doc.id === 'doc-admission';
            const isRation = doc.id === 'doc-ration';

            const showExpired = isIncome && toggles.certExpired;
            const showBigPdf = isAdmission && toggles.bigPdf;

            return (
              <div
                key={doc.id}
                className={`rounded-card border bg-white px-3 py-2 shadow-card ${
                  showExpired
                    ? 'border-saffron border-2'
                    : isRation && !isOcrResolved
                    ? 'border-amber-400 border-2'
                    : 'border-border'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {toggles.certExpired && isIncome && (
                        <span className="px-1.5 py-0.5 rounded bg-saffron text-white font-mono text-[9.5px] font-bold">
                          STEP #1
                        </span>
                      )}
                      {!toggles.certExpired && (
                        <span className="font-mono text-[10px] font-bold text-ink-muted">
                          #{idx + 1}
                        </span>
                      )}
                      <h2 className="font-display font-bold text-[12.5px] text-ink leading-tight">
                        {doc.name[language]}
                      </h2>
                    </div>

                    <div className="mt-0.5 flex items-center gap-2 text-[10px] font-mono text-ink-muted">
                      <span>{toggles.digilockerFail && doc.source.includes('DigiLocker') ? 'Device Upload (Fallback)' : doc.source}</span>
                      <span>·</span>
                      <span>OCR {doc.ocrConfidence.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Status Pill */}
                  {showExpired ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-conflict-soft text-conflict border border-conflict/40 font-mono text-[9.5px] font-bold shrink-0">
                      <AlertTriangle className="w-3 h-3" />
                      EXPIRED
                    </span>
                  ) : isRation && !isOcrResolved ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-saffron-soft text-saffron-dark border border-saffron/50 font-mono text-[9.5px] font-bold shrink-0">
                      NAME CHECK
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-verified-soft text-verified border border-verified/30 font-mono text-[9.5px] font-bold shrink-0">
                      <CheckCircle2 className="w-3 h-3" />
                      VERIFIED
                    </span>
                  )}
                </div>

                {/* Expired Action Note + Live e-Mitra Renewal Button */}
                {showExpired && (
                  <div className="mt-1.5 space-y-1.5">
                    <p className="text-[11px] font-medium text-saffron-dark bg-saffron-soft/60 rounded-lg px-2 py-1">
                      {doc.actionStep}
                    </p>
                    {!isShotMode && (
                      <button
                        type="button"
                        onClick={handleRenewAtEmitra}
                        className="w-full min-h-[38px] px-3 py-1.5 rounded-lg bg-saffron text-white font-display font-bold text-[11.5px] inline-flex items-center justify-center gap-1.5 hover:bg-saffron-dark transition-colors shadow-sm"
                      >
                        <Store className="w-3.5 h-3.5 shrink-0" />
                        <span>Renew at e-Mitra (Simulated)</span>
                      </button>
                    )}
                  </div>
                )}

                {!showExpired && isIncome && !isShotMode && (
                  <p className="mt-1 text-[10.5px] font-mono text-verified font-semibold">
                    {emitraRenewed
                      ? 'Renewed at e-Mitra Counter · Valid 12 months (Synthetic)'
                      : 'Valid Income Certificate verified (Synthetic)'}
                  </p>
                )}

                {/* Big PDF Compression Pill */}
                {showBigPdf && (
                  <div className="mt-1.5 flex items-center justify-between gap-2 rounded-lg bg-primary-soft border border-primary/25 px-2 py-1">
                    <div className="flex items-center gap-1.5 text-[10.5px] font-bold text-primary-dark">
                      <Minimize2 className="w-3.5 h-3.5 text-primary shrink-0" />
                      <span>6.8 MB → 1.4 MB compressed (Synthetic) · Legible</span>
                    </div>
                    <CalloutPin num={2} />
                  </div>
                )}

                {/* OCR Name Mismatch Inline Correction */}
                {isRation && (
                  <div className="mt-1.5 rounded-xl bg-surface-warm border border-border p-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold text-ink">
                        OCR: <span className="font-mono font-bold">“{ocrName}”</span> vs Voice:{' '}
                        <span className="font-mono font-bold">“Ramesh Kumar”</span>
                      </span>
                      <CalloutPin num={3} />
                    </div>

                    {!editingOcr ? (
                      <div className="mt-1.5 flex items-center justify-between gap-2">
                        <span className="text-[10px] text-ink-muted">
                          {isOcrResolved
                            ? 'Matched after citizen verification.'
                            : 'Tap to fix OCR text before submission'}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setDraftOcr(ocrName);
                            setEditingOcr(true);
                          }}
                          className="min-h-[36px] px-2.5 py-1 rounded-lg bg-white border border-primary text-primary font-bold text-[11px] inline-flex items-center gap-1 hover:bg-primary-soft transition-colors shrink-0"
                        >
                          <Pencil className="w-3 h-3" />
                          <span>Correct OCR text</span>
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleSaveOcr} className="mt-1.5 flex items-center gap-1.5">
                        <input
                          type="text"
                          value={draftOcr}
                          onChange={(e) => setDraftOcr(e.target.value)}
                          aria-label="Correct OCR extracted name"
                          className="flex-1 min-w-0 min-h-[38px] px-2.5 py-1 rounded-lg border border-primary bg-white text-xs font-semibold text-ink focus:outline-none focus:ring-2 focus:ring-primary/30"
                        />
                        <button
                          type="submit"
                          className="min-h-[38px] px-3 py-1 rounded-lg bg-verified text-white text-xs font-bold shrink-0"
                        >
                          Save
                        </button>
                      </form>
                    )}
                  </div>
                )}

                {/* Simple Extracted Line for Verified Aadhaar */}
                {doc.id === 'doc-aadhaar' && (
                  <p className="mt-1 text-[10.5px] font-mono text-ink-muted">
                    {doc.ocrExtractedText}
                  </p>
                )}
              </div>
            );
          })}
        </section>

        {onNavigateStep && (
          <button
            type="button"
            onClick={() => onNavigateStep('consent')}
            className="w-full min-h-[44px] rounded-xl bg-primary text-white font-display font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-primary-dark transition-colors shadow-sm"
          >
            <span>Proceed to Citizen Consent Gate</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </main>
    </div>
  );
};
