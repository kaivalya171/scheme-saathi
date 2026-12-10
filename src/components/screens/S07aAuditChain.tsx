import React from 'react';
import {
  AlertOctagon,
  CheckCircle2,
  Link2,
  Link2Off,
  ShieldCheck,
  RefreshCw,
} from 'lucide-react';
import { CalloutItem } from '../../fixtures/types';
import { AUDIT_CHAIN_ENTRIES } from '../../fixtures/operatorAndAudit';
import { useScenario } from '../../state/scenarioStore';
import { ActorChip, SyntheticChip } from '../ui/Badges';
import { AnnotationLegend, CalloutPin } from '../ui/CalloutPin';
import { PrototypeRibbon } from '../ui/PrototypeRibbon';

const CALLOUTS: CalloutItem[] = [
  {
    num: 1,
    title: 'One-Click SHA-256 Chain Verification',
    caption:
      'Verifies every prev_hash link across all 23 append-only audit entries; immediately surfaces row-level hash mismatches.',
  },
  {
    num: 2,
    title: 'Strict Actor Attribution',
    caption:
      'Every log entry tags whether an LLM, Deterministic Rule, System Recovery, or Human Citizen/Operator executed the step.',
  },
  {
    num: 3,
    title: 'Tamper Detection at Row #14',
    caption:
      'Any unauthorized verdict edit mutates row #14 payload_hash, breaking the cryptographic link to row #17 prev_hash.',
  },
];

export const S07aAuditChain: React.FC<{ forceTampered?: boolean }> = ({
  forceTampered,
}) => {
  const { toggles, flipToggle, isShotMode, liveAuditEntries } = useScenario();
  const isTampered = forceTampered ?? toggles.tamperedAudit;
  const rows = isShotMode ? AUDIT_CHAIN_ENTRIES : liveAuditEntries;
  const totalCount = isShotMode ? 23 : 23 + (liveAuditEntries.length - AUDIT_CHAIN_ENTRIES.length);

  return (
    <div
      className={`${
        isShotMode
          ? 'w-[1440px] h-[900px] overflow-hidden'
          : 'w-full max-w-[1440px] min-h-[900px] mx-auto'
      } bg-canvas text-ink flex flex-col font-sans`}
    >
      <PrototypeRibbon rightTag="Append-Only Ledger (Simulated)" />

      <div className="flex-1 px-7 py-4 flex flex-col gap-3.5 min-h-0">
        {/* Top Bar */}
        <header className="bg-white rounded-card border border-border shadow-card px-5 py-3 flex flex-wrap items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3.5">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-sm ${
                isTampered ? 'bg-conflict' : 'bg-primary'
              }`}
            >
              {isTampered ? (
                <Link2Off className="w-5 h-5" />
              ) : (
                <Link2 className="w-5 h-5" />
              )}
            </div>
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="font-display text-xl font-extrabold text-ink">
                  Hash-Chained, Tamper-Evident Audit Log
                </h1>
                <SyntheticChip label="23 ENTRIES · SHA-256 DEMO" />
              </div>
              <p className="text-xs text-ink-muted mt-0.5">
                Case <span className="font-mono font-semibold text-ink">SYN-CASE-2026-0419</span> · Immutable append-only ledger linking intake, rules, consent, and submission
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-ink-muted hidden md:inline">
              {isTampered
                ? 'Tamper simulation active'
                : 'Showing 9 key checkpoints of 23 entries'}
            </span>
            <button
              type="button"
              onClick={() => flipToggle('tamperedAudit')}
              disabled={forceTampered !== undefined}
              className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-2 border-2 transition-all ${
                isTampered
                  ? 'bg-conflict text-white border-red-900/30 hover:bg-red-800 shadow-sm'
                  : 'bg-primary text-white border-primary-dark hover:bg-primary-dark shadow-sm'
              } ${forceTampered !== undefined ? 'opacity-90 cursor-default' : ''}`}
            >
              <RefreshCw className="w-4 h-4 shrink-0" />
              <span>
                {isTampered ? 'Verify chain (Restore & Re-Verify)' : 'Verify chain'}
              </span>
            </button>
          </div>
        </header>

        {/* Big Status Banner */}
        <div
          className={`rounded-card px-5 py-3.5 border-2 flex items-center justify-between gap-4 shadow-card shrink-0 relative ${
            isTampered
              ? 'bg-conflict-soft border-conflict text-conflict'
              : 'bg-verified-soft border-verified text-verified'
          }`}
        >
          <div className="absolute -top-2.5 left-4 z-30">
            <CalloutPin num={1} />
          </div>

          <div className="flex items-center gap-3">
            {isTampered ? (
              <AlertOctagon className="w-7 h-7 shrink-0 text-conflict" />
            ) : (
              <CheckCircle2 className="w-7 h-7 shrink-0 text-verified" />
            )}
            <div>
              <div className="font-display text-lg font-extrabold leading-tight">
                {isTampered
                  ? 'Chain broken at row 14 — Payload hash mismatch with row 17 prev_hash'
                  : `Chain verified — ${totalCount} entries · SHA-256 links intact`}
              </div>
              <div className="text-xs font-medium mt-0.5 text-ink">
                {isTampered
                  ? 'Expected 0x9e12...64d8 at seq #14, computed 0xDEAD...BAD0 after unauthorized verdict mutation.'
                  : 'Every entry from seq #1 (GENESIS) through seq #23 matches its cryptographic predecessor.'}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span
              className={`px-3 py-1 rounded-full font-mono text-xs font-bold border ${
                isTampered
                  ? 'bg-conflict text-white border-red-900/30'
                  : 'bg-verified text-white border-emerald-900/20'
              }`}
            >
              {isTampered ? 'INTEGRITY FAILED' : 'SHA-256 VERIFIED'}
            </span>
          </div>
        </div>

        {/* Append-Only Table */}
        <div className="bg-white rounded-card border border-border shadow-card flex-1 flex flex-col min-h-0 overflow-hidden relative">
          <div className="absolute top-2.5 left-[235px] z-30">
            <CalloutPin num={2} />
          </div>
          <div className="absolute top-[258px] right-4 z-30">
            <CalloutPin num={3} />
          </div>

          <div className="px-5 py-2.5 bg-primary-dark text-white flex items-center justify-between text-xs shrink-0">
            <div className="flex items-center gap-2 font-mono font-bold">
              <ShieldCheck className="w-4 h-4 text-amber-300" />
              <span>APPEND-ONLY AUDIT STREAM (SIMULATED)</span>
            </div>
            <div className="flex items-center gap-2 text-[11px] font-mono text-cyan-100">
              <span>Algorithm: SHA-256</span>
              <span>·</span>
              <span>Genesis: 0x0000...0000</span>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-surface-warm border-b-2 border-border sticky top-0 z-10">
                <tr className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  <th className="py-2.5 px-4 w-[70px]">seq</th>
                  <th className="py-2.5 px-3 w-[95px]">time</th>
                  <th className="py-2.5 px-3 w-[250px]">actor</th>
                  <th className="py-2.5 px-3">action</th>
                  <th className="py-2.5 px-3 w-[175px]">payload_hash</th>
                  <th className="py-2.5 px-4 w-[205px]">prev_hash</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border font-mono text-xs">
                {rows.map((entry) => {
                  const isRow14 = entry.seq === 14;
                  const isRow17 = entry.seq === 17;
                  const row14Broken = isTampered && isRow14;
                  const row17BrokenLink = isTampered && isRow17;

                  return (
                    <React.Fragment key={entry.seq}>
                      <tr
                        className={`transition-colors ${
                          row14Broken
                            ? 'bg-conflict-soft border-l-4 border-l-conflict'
                            : row17BrokenLink
                            ? 'bg-amber-50 border-l-4 border-l-saffron'
                            : 'hover:bg-canvas/50'
                        }`}
                      >
                        <td className="py-2.5 px-4 font-bold tabular-nums">
                          <span
                            className={`inline-flex items-center justify-center px-2 py-0.5 rounded ${
                              row14Broken
                                ? 'bg-conflict text-white'
                                : 'bg-canvas border border-border text-ink'
                            }`}
                          >
                            #{entry.seq}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 text-ink-muted tabular-nums">
                          {entry.time}
                        </td>
                        <td className="py-2.5 px-3 font-sans">
                          <div className="flex items-center gap-2">
                            <ActorChip type={entry.actorType} label={entry.actorType} />
                            <span className="text-xs font-semibold text-ink truncate">
                              {entry.actor}
                            </span>
                          </div>
                        </td>
                        <td className="py-2.5 px-3 text-ink font-medium">
                          {entry.action}
                        </td>
                        <td className="py-2.5 px-3 tabular-nums">
                          {row14Broken ? (
                            <div className="space-y-0.5">
                              <span className="px-1.5 py-0.5 rounded bg-conflict text-white font-bold text-[11px]">
                                0xDEAD...BAD0
                              </span>
                              <div className="text-[10px] text-conflict line-through">
                                {entry.payloadHash}
                              </div>
                            </div>
                          ) : (
                            <span className="px-2 py-0.5 rounded bg-primary-soft/60 text-primary-dark font-semibold">
                              {entry.payloadHash}
                            </span>
                          )}
                        </td>
                        <td className="py-2.5 px-4 tabular-nums">
                          {row17BrokenLink ? (
                            <div className="flex items-center gap-1.5">
                              <span className="px-1.5 py-0.5 rounded bg-conflict text-white font-bold text-[11px]">
                                {entry.prevHash} ≠ 0xDEAD
                              </span>
                            </div>
                          ) : (
                            <span className="text-ink-muted">{entry.prevHash}</span>
                          )}
                        </td>
                      </tr>

                      {row14Broken && entry.tamperReason && (
                        <tr className="bg-conflict text-white">
                          <td colSpan={6} className="px-5 py-2 font-sans text-xs">
                            <div className="flex items-center justify-between gap-4">
                              <div className="flex items-center gap-2 font-bold">
                                <AlertOctagon className="w-4 h-4 shrink-0" />
                                <span>
                                  TAMPER ALERT (SEQ #14): {entry.tamperReason}
                                </span>
                              </div>
                              <span className="font-mono text-[11px] bg-black/25 px-2 py-0.5 rounded shrink-0">
                                Row #14 computed hash ≠ Row #17 prev_hash ({entry.payloadHash})
                              </span>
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
        </div>
      </div>

      <AnnotationLegend items={CALLOUTS} />
    </div>
  );
};
