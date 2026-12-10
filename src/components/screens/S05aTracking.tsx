import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  AlertOctagon,
  RefreshCw,
  CalendarClock,
  BellRing,
  Store,
  ArrowRight,
  ShieldCheck,
  Play,
} from 'lucide-react';
import { PrototypeRibbon } from '../ui/PrototypeRibbon';
import { ActorChip, SyntheticChip } from '../ui/Badges';
import { CalloutPin } from '../ui/CalloutPin';
import { useScenario } from '../../state/scenarioStore';
import { CITIZEN_PROFILE, TRACKING_TIMELINE } from '../../fixtures/citizenFlow';
import { CitizenScreenProps } from './S03aVoiceIntake';

export const S05aTracking: React.FC<CitizenScreenProps> = ({ onNavigateStep }) => {
  const { toggles, operatorStatus, isShotMode, appendAuditEvent } = useScenario();
  const [visibleSteps, setVisibleSteps] = useState<number>(3);
  const [replaying, setReplaying] = useState(false);

  const allItems = toggles.portal503
    ? TRACKING_TIMELINE
    : TRACKING_TIMELINE.filter((item) => item.state === 'success');

  const timelineItems = isShotMode ? allItems : allItems.slice(0, visibleSteps);

  useEffect(() => {
    if (!replaying || isShotMode) return;
    setVisibleSteps(1);
    const t1 = setTimeout(() => {
      setVisibleSteps(2);
      appendAuditEvent('Tracking Agent', 'RULE', 'PORTAL_503_RETRY_REPLAY (IDEM-SYN-4471-VS01)');
    }, 950);
    const t2 = setTimeout(() => {
      setVisibleSteps(3);
      setReplaying(false);
      appendAuditEvent('Tracking Agent', 'RULE', 'PORTAL_SUBMIT_CONFIRMED (SYN-REF-2026-8841)');
    }, 1900);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [replaying]);

  const handleReplay = () => {
    if (replaying) return;
    setReplaying(true);
  };

  const isInProcessDone = operatorStatus === 'In process' || operatorStatus === 'Ready';
  const isReadyDone = operatorStatus === 'Ready';

  return (
    <div className="flex-1 flex flex-col h-full bg-canvas text-ink overflow-hidden">
      <PrototypeRibbon compact rightTag="Tracking Agent" />

      {/* Rich Header */}
      <header className="bg-primary text-white px-3.5 py-2.5 shrink-0 shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h1 className="font-display font-bold text-[15px] leading-tight">
              Submission &amp; Status Tracking
            </h1>
            <p className="text-[11px] text-cyan-100 mt-0.5">
              Vidya Setu Girls College Grant (DEMO)
            </p>
          </div>
          <SyntheticChip label="IDEMPOTENT" />
        </div>

        <div className="mt-2 flex items-center justify-between gap-2">
          <ActorChip type="RULE" label="Tracking Agent (No LLM · Consent Token)" />
        </div>
      </header>

      {/* Scrollable Body */}
      <main className="flex-1 overflow-y-auto px-3 py-2.5 space-y-2.5">
        {/* Idempotent Submission & 503 Recovery Timeline */}
        <section className="relative rounded-card bg-white border border-border px-3 py-2.5 shadow-card">
          <div className="flex items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
              <h2 className="font-display font-bold text-[12px] text-ink">
                Deterministic Portal Handshake
              </h2>
            </div>
            <div className="flex items-center gap-1.5">
              {!isShotMode && toggles.portal503 && (
                <button
                  type="button"
                  onClick={handleReplay}
                  disabled={replaying}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-primary-soft text-primary-dark font-mono text-[9.5px] font-bold border border-primary/30 hover:bg-primary hover:text-white transition-colors disabled:opacity-50"
                >
                  <Play className="w-3 h-3" />
                  <span>{replaying ? 'Retrying...' : 'Replay 503'}</span>
                </button>
              )}
              <CalloutPin num={1} />
            </div>
          </div>

          <div className="space-y-2">
            {timelineItems.map((item) => {
              if (item.state === 'error') {
                return (
                  <div
                    key={item.id}
                    className="rounded-xl bg-conflict-soft border border-conflict/50 px-2.5 py-2 flex items-start gap-2"
                  >
                    <AlertOctagon className="w-4 h-4 text-conflict shrink-0 mt-0.5" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[11.5px] font-bold text-conflict leading-tight">
                          503 Service Unavailable — GovPortal (Simulated)
                        </span>
                        <span className="font-mono text-[9.5px] text-conflict/80 shrink-0">
                          {item.time}
                        </span>
                      </div>
                      <p className="text-[10.5px] text-ink-muted mt-0.5 leading-snug">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                );
              }

              if (item.state === 'retry') {
                return (
                  <div
                    key={item.id}
                    className="rounded-xl bg-primary-soft border border-primary/40 px-2.5 py-2 flex items-start gap-2"
                  >
                    <RefreshCw
                      className={`w-4 h-4 text-primary shrink-0 mt-0.5 ${
                        replaying ? 'animate-spin' : ''
                      }`}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[11.5px] font-bold text-primary-dark leading-tight">
                          Retrying with same idempotency key (no duplicate) · IDEM-SYN-4471-VS01
                        </span>
                        <span className="font-mono text-[9.5px] text-primary shrink-0">
                          {item.time}
                        </span>
                      </div>
                      <p className="text-[10px] font-mono text-primary-dark/80 mt-0.5">
                        Consent token: CNS-9914-OK (Synthetic)
                      </p>
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={item.id}
                  className="rounded-xl bg-verified-soft border border-verified/50 px-2.5 py-2 flex items-start gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-verified shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[11.5px] font-bold text-verified leading-tight">
                        Submitted · Ref: SYN-REF-2026-8841 (Synthetic)
                      </span>
                      <span className="font-mono text-[9.5px] text-verified shrink-0">
                        {item.time}
                      </span>
                    </div>
                    <p className="text-[10px] font-mono text-emerald-900/80 mt-0.5">
                      GovPortal (Simulated) · Key IDEM-SYN-4471-VS01
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Visual 3-Step Status Stepper + Ready Notification */}
        <section className="relative rounded-card bg-white border border-border px-3 py-2.5 shadow-card space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display font-bold text-[12px] text-ink">
              Application Progress
            </h2>
            <CalloutPin num={2} />
          </div>

          <div className="grid grid-cols-3 items-center gap-1 pt-0.5">
            {/* Step 1: Submitted */}
            <div className="flex flex-col items-center text-center relative">
              <div className="w-7 h-7 rounded-full bg-verified text-white flex items-center justify-center shadow-sm z-10">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <span className="text-[10.5px] font-bold text-verified mt-1">
                Submitted
              </span>
              <span className="text-[9px] font-mono text-ink-muted">Done</span>
              <div className="absolute top-3.5 left-1/2 w-full h-[2px] bg-verified -z-0" />
            </div>

            {/* Step 2: In process */}
            <div className="flex flex-col items-center text-center relative">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center shadow-sm z-10 ${
                  isInProcessDone ? 'bg-verified text-white' : 'bg-slate-200 text-slate-500'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <span
                className={`text-[10.5px] font-bold mt-1 ${
                  isInProcessDone ? 'text-verified' : 'text-ink-muted'
                }`}
              >
                In process
              </span>
              <span className="text-[9px] font-mono text-ink-muted">
                {isInProcessDone ? 'Done' : 'Pending'}
              </span>
              <div className="absolute top-3.5 left-1/2 w-full h-[2px] bg-verified -z-0" />
            </div>

            {/* Step 3: Ready */}
            <div className="flex flex-col items-center text-center relative">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center shadow-elevated ring-4 z-10 ${
                  isReadyDone
                    ? 'bg-verified text-white ring-verified-soft'
                    : 'bg-saffron text-white ring-saffron-soft'
                }`}
              >
                <BellRing className="w-3.5 h-3.5" />
              </div>
              <span
                className={`text-[10.5px] font-extrabold mt-1 ${
                  isReadyDone ? 'text-verified' : 'text-saffron-dark'
                }`}
              >
                Ready
              </span>
              <span
                className={`text-[9px] font-mono font-bold ${
                  isReadyDone ? 'text-verified' : 'text-saffron-dark'
                }`}
              >
                {isReadyDone ? 'Ready!' : 'Active'}
              </span>
            </div>
          </div>

          {/* Green Notification Bubble */}
          <div className="rounded-xl bg-verified text-white px-3 py-2 flex items-center gap-2 shadow-sm">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-100" />
            <span className="text-[11.5px] font-bold leading-snug">
              Ready to collect — Verification slip issued
            </span>
          </div>

          {/* Deadline Reminder Chip */}
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-saffron-soft border border-saffron/50 text-saffron-dark text-[10.5px] font-bold">
            <CalendarClock className="w-3.5 h-3.5 shrink-0 text-saffron" />
            <span>Submit physical receipt by 30 Jul 2026 · Synthetic</span>
          </div>
        </section>

        {/* Bottom Saffron Fallback Card for e-Mitra / CSC Counter */}
        <section className="relative rounded-card bg-saffron-soft border-2 border-saffron px-3 py-2.5 shadow-card">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-start gap-2">
              <div className="w-8 h-8 rounded-xl bg-saffron text-white flex items-center justify-center shrink-0 mt-0.5">
                <Store className="w-4 h-4" />
              </div>
              <div>
                <div className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-saffron-dark">
                  Assisted Counter Handoff (Simulated)
                </div>
                <p className="text-[11.5px] font-bold text-ink leading-snug mt-0.5">
                  Case summary prepared for e-Mitra / CSC counter (Masked ID: {CITIZEN_PROFILE.maskedAadhaar})
                </p>
              </div>
            </div>
            <CalloutPin num={3} />
          </div>

          {onNavigateStep && (
            <button
              type="button"
              onClick={() => onNavigateStep('operator')}
              className="mt-2 w-full min-h-[44px] rounded-xl bg-primary text-white font-display font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-primary-dark transition-colors shadow-sm"
            >
              <span>Open e-Mitra Operator Console</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </section>
      </main>
    </div>
  );
};
