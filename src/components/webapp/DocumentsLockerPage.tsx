import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  CloudDownload,
  Edit3,
  FileText,
  Minimize2,
  RefreshCw,
  ShieldAlert,
  Upload,
  WifiOff,
} from 'lucide-react';
import {
  PORTAL_MAX_FILE_BYTES,
  WebsiteDocStatus,
  WebsiteDocument,
  useWebsite,
} from '../../state/websiteStore';

function formatBytes(bytes: number): string {
  if (bytes >= 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB (${bytes.toLocaleString('en-IN')} bytes)`;
  }
  return `${Math.max(1, Math.round(bytes / 1024))} KB (${bytes.toLocaleString('en-IN')} bytes)`;
}

const STATUS_LABEL: Record<
  WebsiteDocStatus,
  { label: string; textClass: string }
> = {
  verified: { label: 'Verified', textClass: 'text-verified' },
  compressed: { label: 'Compressed & Ready', textClass: 'text-primary-dark' },
  expired: { label: 'Expired Certificate', textClass: 'text-saffron-dark' },
  mismatch: { label: 'Check Spelling', textClass: 'text-conflict' },
  fallback: { label: 'Upload Required', textClass: 'text-saffron-dark' },
  pending: { label: 'Over 2 MB Limit', textClass: 'text-conflict' },
};

export const DocumentsLockerPage: React.FC = () => {
  const {
    language,
    documents,
    digilockerOutage,
    setDigilockerOutage,
    uploadDocumentFile,
    compressDocument,
    updateDocumentOcr,
    renewExpiredDocument,
    fetchFromDigiLocker,
  } = useWebsite();

  const [newDocTitle, setNewDocTitle] = useState<string>('');
  const [targetSlotId, setTargetSlotId] = useState<string>('__new__');
  const [editingOcrId, setEditingOcrId] = useState<string | null>(null);
  const [ocrDraft, setOcrDraft] = useState<string>('');
  const [fetchingDocId, setFetchingDocId] = useState<string | null>(null);
  const [gatewayNotice, setGatewayNotice] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const handleGlobalFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const slot = targetSlotId === '__new__' ? null : targetSlotId;
    const doc = uploadDocumentFile(slot, file, newDocTitle.trim() || undefined);
    setNewDocTitle('');
    setGatewayNotice({
      type: doc.fileSizeBytes > PORTAL_MAX_FILE_BYTES ? 'error' : 'success',
      text:
        doc.fileSizeBytes > PORTAL_MAX_FILE_BYTES
          ? `Uploaded "${file.name}" (${(file.size / (1024 * 1024)).toFixed(2)} MB). Exceeds 2 MB portal limit. Click "Optimize / Compress PDF" below.`
          : `Uploaded "${file.name}" (${Math.max(1, Math.round(file.size / 1024))} KB) from device.`,
    });
    e.target.value = '';
  };

  const handlePerDocUpload = (docId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const doc = uploadDocumentFile(docId, file);
    setGatewayNotice({
      type: doc.fileSizeBytes > PORTAL_MAX_FILE_BYTES ? 'error' : 'success',
      text:
        doc.fileSizeBytes > PORTAL_MAX_FILE_BYTES
          ? `Replaced with "${file.name}" (${(file.size / (1024 * 1024)).toFixed(2)} MB). Exceeds 2 MB limit and is ready to compress.`
          : `Replaced slot with "${file.name}" (${Math.max(1, Math.round(file.size / 1024))} KB).`,
    });
    e.target.value = '';
  };

  const handleSimulateOversizedPdf = () => {
    const oversizedBytes = Math.round(2.65 * 1024 * 1024);
    const buffer = new Uint8Array(oversizedBytes);
    const syntheticBigFile = new File([buffer], 'jamabandi_land_scan_600dpi.pdf', {
      type: 'application/pdf',
    });
    const doc = uploadDocumentFile(null, syntheticBigFile, 'Land Record Scan (600 DPI)');
    setGatewayNotice({
      type: 'error',
      text: `Loaded "${doc.fileName}" (${(doc.fileSizeBytes / (1024 * 1024)).toFixed(2)} MB). Exceeds 2 MB portal cap. Click "Optimize / Compress PDF" to recover.`,
    });
  };

  const handleDigiLockerFetch = (doc: WebsiteDocument) => {
    setFetchingDocId(doc.id);
    setGatewayNotice(null);
    window.setTimeout(() => {
      const res = fetchFromDigiLocker(doc.id);
      setFetchingDocId(null);
      if (res.ok) {
        setGatewayNotice({
          type: 'success',
          text: `Fetched "${doc.name[language]}" via DigiLocker (Simulated) and verified e-KYC.`,
        });
      } else {
        setGatewayNotice({
          type: 'error',
          text:
            res.error ??
            'DigiLocker (Simulated) 503 Unavailable. Please use Upload Proof from device below.',
        });
      }
    }, 350);
  };

  const startOcrEdit = (doc: WebsiteDocument) => {
    setEditingOcrId(doc.id);
    setOcrDraft(doc.ocrExtractedText);
  };

  const saveOcrEdit = (docId: string) => {
    if (!ocrDraft.trim()) return;
    updateDocumentOcr(docId, ocrDraft.trim());
    setEditingOcrId(null);
    setGatewayNotice({
      type: 'success',
      text: 'Document text updated and recorded in the audit log.',
    });
  };

  const verifiedCount = documents.filter(
    (d) => d.status === 'verified' || d.status === 'compressed'
  ).length;
  const attentionCount = documents.length - verifiedCount;

  return (
    <div className="space-y-5 sm:space-y-6 min-w-0">
      {/* Header & Real Upload Controls */}
      <section className="rounded-sheet bg-white border border-border p-4 sm:p-6 shadow-card space-y-5 min-w-0">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="space-y-1 min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              Documents Locker · 2 MB Portal File Limit
            </p>
            <h1 className="font-display font-bold text-xl sm:text-3xl text-ink leading-snug">
              Upload Proof, Fix Expiry &amp; Verify Certificates
            </h1>
            <p className="text-sm text-ink-muted max-w-3xl">
              Upload real PDF or photo files from your device, shrink large scans over 2 MB, renew expired certificates, or fetch via DigiLocker (Simulated).
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 shrink-0">
            <span className="text-xs sm:text-sm font-medium text-ink">
              <strong className="text-verified">{verifiedCount} Ready</strong> ·{' '}
              <strong className="text-saffron-dark">{attentionCount} Need Action</strong>
            </span>

            <button
              type="button"
              onClick={() => setDigilockerOutage(!digilockerOutage)}
              aria-pressed={digilockerOutage}
              className={`w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl border text-xs sm:text-sm font-bold transition-colors ${
                digilockerOutage
                  ? 'bg-conflict text-white border-conflict shadow-sm'
                  : 'bg-surface-warm text-ink border-border hover:border-conflict/50'
              }`}
            >
              <WifiOff className="w-4 h-4 shrink-0" />
              <span>
                {digilockerOutage
                  ? 'DigiLocker 503 Outage: ON'
                  : 'Simulate DigiLocker Outage'}
              </span>
            </button>
          </div>
        </div>

        {/* Upload Proof Bar */}
        <div className="border-t border-border pt-4 grid grid-cols-1 lg:grid-cols-12 gap-3 items-end">
          <div className="lg:col-span-4 min-w-0">
            <label className="block text-xs font-semibold text-ink-muted mb-1">
              Where to Save File
            </label>
            <select
              value={targetSlotId}
              onChange={(e) => setTargetSlotId(e.target.value)}
              className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-border bg-surface-warm/60 text-base sm:text-sm font-medium text-ink focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white"
            >
              <option value="__new__">+ Add as New Document</option>
              {documents.map((d) => (
                <option key={d.id} value={d.id}>
                  Replace: {d.name[language]}
                </option>
              ))}
            </select>
          </div>

          {targetSlotId === '__new__' && (
            <div className="lg:col-span-3 min-w-0">
              <label className="block text-xs font-semibold text-ink-muted mb-1">
                Document Name (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. Jamabandi Land Copy"
                value={newDocTitle}
                onChange={(e) => setNewDocTitle(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-border bg-surface-warm/60 text-base sm:text-sm text-ink focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white"
              />
            </div>
          )}

          <div
            className={`${
              targetSlotId === '__new__' ? 'lg:col-span-5' : 'lg:col-span-8'
            } flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5`}
          >
            <label className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-white font-display font-bold text-sm cursor-pointer transition-colors shadow-sm">
              <Upload className="w-4 h-4 shrink-0" />
              <span>Upload Proof (PDF / Image)</span>
              <input
                type="file"
                accept=".pdf,image/*"
                onChange={handleGlobalFileChange}
                className="sr-only"
              />
            </label>

            <button
              type="button"
              onClick={handleSimulateOversizedPdf}
              className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-saffron/50 bg-saffron-soft text-saffron-dark font-semibold text-xs sm:text-sm hover:bg-amber-100 transition-colors"
            >
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Test &gt;2 MB Oversized PDF</span>
            </button>
          </div>
        </div>

        {gatewayNotice && (
          <div
            className={`border-l-4 px-4 py-2.5 flex items-start sm:items-center gap-2.5 text-xs sm:text-sm font-medium rounded-r-xl ${
              gatewayNotice.type === 'error'
                ? 'border-conflict bg-conflict-soft text-conflict'
                : 'border-verified bg-verified-soft text-verified'
            }`}
          >
            {gatewayNotice.type === 'error' ? (
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 sm:mt-0" />
            ) : (
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 sm:mt-0" />
            )}
            <span className="break-words">{gatewayNotice.text}</span>
          </div>
        )}
      </section>

      {/* Document Cards Grid (Flat Hairline Editorial Sections) */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {documents.map((doc) => {
          const statusMeta = STATUS_LABEL[doc.status];
          const isOversized = doc.needsCompression || doc.fileSizeBytes > PORTAL_MAX_FILE_BYTES;
          const isEditingOcr = editingOcrId === doc.id;
          const isFetching = fetchingDocId === doc.id;

          const leftAccent =
            isOversized || doc.status === 'mismatch'
              ? 'border-l-4 border-l-conflict'
              : doc.status === 'expired' || doc.status === 'fallback'
              ? 'border-l-4 border-l-saffron'
              : 'border-l-4 border-l-verified';

          return (
            <article
              key={doc.id}
              data-doc-id={doc.id}
              className={`rounded-card bg-white border border-border ${leftAccent} p-4 sm:p-5 shadow-card flex flex-col justify-between gap-4 min-w-0`}
            >
              <div className="divide-y divide-border/70 space-y-3 min-w-0">
                {/* Title + Status */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1.5 sm:gap-2">
                  <div className="flex items-start gap-2.5 min-w-0">
                    <FileText className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <h2 className="font-display font-bold text-base sm:text-lg text-ink leading-snug break-words">
                        {doc.name[language]}
                      </h2>
                      <p className="text-xs text-ink-muted mt-0.5 break-words">
                        Source: <strong className="text-ink">{doc.source}</strong>
                      </p>
                    </div>
                  </div>
                  <span className={`text-xs font-mono font-bold uppercase shrink-0 ${statusMeta.textClass}`}>
                    {statusMeta.label}
                  </span>
                </div>

                {/* Real Filename, Byte Size & Alert */}
                <div className="pt-3 text-xs space-y-1.5 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-2">
                    <span className="font-mono font-semibold text-ink break-all">
                      {doc.fileName}
                    </span>
                    <span className="font-mono font-semibold text-primary-dark tabular-nums shrink-0">
                      {formatBytes(doc.fileSizeBytes)}
                    </span>
                  </div>
                  {doc.compressedFromBytes && (
                    <p className="text-[11px] text-verified font-medium break-words">
                      Compressed from {formatBytes(doc.compressedFromBytes)} to{' '}
                      {formatBytes(doc.fileSizeBytes)}
                    </p>
                  )}
                  {(doc.issuedDate || doc.expiryDate) && (
                    <p className="text-[11px] text-ink-muted break-words">
                      {doc.issuedDate ? `Issued: ${doc.issuedDate}` : ''}
                      {doc.expiryDate ? ` · Expiry: ${doc.expiryDate}` : ''}
                    </p>
                  )}
                  {doc.alertTitle && (
                    <div
                      className={`pt-1 text-xs break-words ${
                        isOversized || doc.status === 'mismatch'
                          ? 'text-conflict'
                          : doc.status === 'compressed'
                          ? 'text-verified'
                          : 'text-saffron-dark'
                      }`}
                    >
                      <p className="font-bold">{doc.alertTitle}</p>
                      {doc.alertDetail && <p className="text-ink-muted">{doc.alertDetail}</p>}
                    </div>
                  )}
                </div>

                {/* OCR Readback & Inline Name Correction */}
                <div className="pt-3 space-y-2 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-ink-muted">
                      Text Read From Document ({Math.round(doc.ocrConfidence * 100)}% match)
                    </span>
                    {!isEditingOcr && (
                      <button
                        type="button"
                        onClick={() => startOcrEdit(doc)}
                        className="min-h-[44px] inline-flex items-center gap-1 text-xs font-bold text-primary hover:text-primary-dark"
                      >
                        <Edit3 className="w-3.5 h-3.5 shrink-0" />
                        <span>Correct OCR Text</span>
                      </button>
                    )}
                  </div>

                  {isEditingOcr ? (
                    <div className="space-y-2">
                      <input
                        type="text"
                        aria-label={`Edit OCR text for ${doc.name.en}`}
                        value={ocrDraft}
                        onChange={(e) => setOcrDraft(e.target.value)}
                        className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-primary/50 bg-white text-base sm:text-sm text-ink focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingOcrId(null)}
                          className="w-full sm:w-auto min-h-[44px] px-3.5 py-2 rounded-lg border border-border bg-white text-xs font-semibold text-ink"
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          onClick={() => saveOcrEdit(doc.id)}
                          className="w-full sm:w-auto min-h-[44px] px-4 py-2 rounded-lg bg-primary text-white text-xs font-bold hover:bg-primary-dark"
                        >
                          Save Correction
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="text-xs font-mono text-ink bg-surface-warm/70 rounded-lg px-3 py-2 border border-border/60 break-words">
                      {doc.ocrExtractedText}
                    </p>
                  )}
                </div>
              </div>

              {/* Action Buttons Row (Mobile Stacked Full-Width 44px+ Tap Targets) */}
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2 pt-3 border-t border-border/70">
                {isOversized && (
                  <button
                    type="button"
                    onClick={() => compressDocument(doc.id)}
                    className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-conflict text-white text-xs sm:text-sm font-bold hover:opacity-90 shadow-sm"
                  >
                    <Minimize2 className="w-4 h-4 shrink-0" />
                    <span>Optimize / Compress PDF</span>
                  </button>
                )}

                {doc.status === 'expired' && (
                  <button
                    type="button"
                    onClick={() => renewExpiredDocument(doc.id)}
                    className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-saffron hover:bg-saffron-dark text-white text-xs sm:text-sm font-bold shadow-sm transition-colors"
                  >
                    <RefreshCw className="w-4 h-4 shrink-0" />
                    <span>Renew at e-Mitra (Simulated)</span>
                  </button>
                )}

                <button
                  type="button"
                  disabled={isFetching}
                  onClick={() => handleDigiLockerFetch(doc)}
                  className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border border-primary/40 bg-primary-soft/55 text-primary-dark text-xs sm:text-sm font-bold hover:bg-primary-soft transition-colors disabled:opacity-60"
                >
                  <CloudDownload className={`w-4 h-4 shrink-0 ${isFetching ? 'animate-bounce' : ''}`} />
                  <span>
                    {isFetching ? 'Fetching DigiLocker...' : 'Fetch via DigiLocker (Simulated)'}
                  </span>
                </button>

                <label className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border border-border bg-surface-warm text-ink text-xs sm:text-sm font-bold hover:bg-white cursor-pointer transition-colors">
                  <Upload className="w-4 h-4 shrink-0" />
                  <span>Upload Proof</span>
                  <input
                    type="file"
                    accept=".pdf,image/*"
                    onChange={(e) => handlePerDocUpload(doc.id, e)}
                    className="sr-only"
                  />
                </label>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
};
