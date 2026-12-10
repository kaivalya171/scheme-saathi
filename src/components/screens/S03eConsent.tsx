import React, { useState } from 'react';
import {
  ShieldCheck,
  Mic,
  Fingerprint,
  Lock,
  CheckCircle2,
  ArrowRight,
  Send,
  KeyRound,
} from 'lucide-react';
import { PrototypeRibbon } from '../ui/PrototypeRibbon';
import { ActorChip, SyntheticChip } from '../ui/Badges';
import { CalloutPin } from '../ui/CalloutPin';
import { formatINR, useScenario } from '../../state/scenarioStore';
import { CONSENT_FIELDS, INTAKE_COPY } from '../../fixtures/citizenFlow';
import { CitizenScreenProps } from './S03aVoiceIntake';

export const S03eConsent: React.FC<CitizenScreenProps> = ({ onNavigateStep }) => {
  const { language, consentGranted, setConsentGranted, declaredIncome, speakText } =
    useScenario();
  const [approvalMethod, setApprovalMethod] = useState<'tap' | 'voice' | null>(null);
  const copy = INTAKE_COPY[language];

  const handleApprove = (method: 'tap' | 'voice') => {
    setApprovalMethod(method);
    setConsentGranted(true);
    if (method === 'voice') {
      speakText(
        language === 'hi'
          ? 'मंज़ूरी मिल गई। अब ट्रैकिंग एजेंट आवेदन भेज रहा है।'
          : 'Voice consent granted. Signed token issued for Tracking Agent.',
        language
      );
    }
  };

  const fieldsWithLiveIncome = CONSENT_FIELDS.map((item) =>
    item.field === 'Declared Annual Income'
      ? {
          ...item,
          value: `${formatINR(declaredIncome)} (Synthetic · Read-back confirmed)`,
        }
      : item
  );

  return (
    <div className="flex-1 flex flex-col h-full bg-canvas text-ink overflow-hidden">
      <PrototypeRibbon compact rightTag="Consent Gate" />

      {/* Visual CONSENT GATE Shield Header */}
      <header className="bg-saffron text-white px-3.5 py-2.5 shrink-0 shadow-sm relative">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-white/20 border border-white/30 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-amber-100">
                CONSENT GATE · ZERO-TRUST BOUNDARY
              </div>
              <h1 className="font-display font-extrabold text-[15px] leading-tight">
                {copy.consentTitle}
              </h1>
            </div>
          </div>
          <CalloutPin num={1} />
        </div>

        <div className="mt-2 flex items-center justify-between gap-2">
          <ActorChip type="HUMAN" label="Human Approval Required" />
          <SyntheticChip label="TOKEN PREVIEW" />
        </div>
      </header>

      {/* Scrollable Body */}
      <main className="flex-1 overflow-y-auto px-3 py-2.5 space-y-2.5">
        {/* Explicit Deterministic Rule Notice */}
        <div className="rounded-xl bg-primary-soft border border-primary/30 px-3 py-2 flex items-start gap-2">
          <Lock className="w-4 h-4 text-primary shrink-0 mt-0.5" />
          <p className="text-[11.5px] font-bold text-primary-dark leading-snug">
            Only the deterministic Tracking Agent can submit, and only with this signed consent token.
          </p>
        </div>

        {/* Destination, Action & Token Card */}
        <section className="rounded-card bg-white border border-border px-3 py-2 shadow-card space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-[11px]">
            <span className="font-semibold text-ink-muted">Destination</span>
            <span className="font-mono font-bold text-primary flex items-center gap-1">
              <Send className="w-3 h-3" />
              GovPortal (Simulated)
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 text-[11px] border-t border-border/60 pt-1.5">
            <span className="font-semibold text-ink-muted shrink-0">Action</span>
            <span className="font-bold text-ink text-right leading-tight">
              Submit Vidya Setu Girls College Grant (DEMO)
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 text-[11px] border-t border-border/60 pt-1.5">
            <span className="font-semibold text-ink-muted flex items-center gap-1">
              <KeyRound className="w-3 h-3 text-saffron" />
              Consent Token
            </span>
            <span className="px-2 py-0.5 rounded bg-saffron-soft text-saffron-dark border border-saffron/40 font-mono text-[10.5px] font-bold">
              CNS-9914-OK (Synthetic)
            </span>
          </div>
        </section>

        {/* Exact 4 Fields Being Shared */}
        <section className="relative rounded-card bg-white border border-border px-3 py-2.5 shadow-card">
          <div className="flex items-center justify-between gap-2 mb-2">
            <h2 className="font-display font-bold text-[12px] text-ink">
              Exact Fields Shared (4 of 4)
            </h2>
            <CalloutPin num={2} />
          </div>

          <div className="divide-y divide-border/70">
            {fieldsWithLiveIncome.map((item) => (
              <div key={item.field} className="py-1.5 first:pt-0 last:pb-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10.5px] font-semibold text-ink-muted">
                    {item.field}
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-primary-soft text-primary-dark font-mono text-[9.5px] font-semibold shrink-0">
                    {item.source}
                  </span>
                </div>
                <div className="text-[12px] font-bold text-ink mt-0.5">
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Instant Visual Confirmation when Granted */}
        {consentGranted && (
          <div className="rounded-xl bg-verified-soft border-2 border-verified px-3 py-2 flex items-center justify-between gap-2 text-verified shadow-card">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <div className="text-[11px] leading-snug">
                <div className="font-bold">
                  Consent Granted {approvalMethod === 'voice' ? 'by Voice' : 'by Tap'} · Signed Token CNS-9914-OK
                </div>
                <div className="font-mono text-[10px] text-emerald-900/80">
                  Unlocked deterministic Tracking Agent handoff
                </div>
              </div>
            </div>
            {onNavigateStep && (
              <button
                type="button"
                onClick={() => onNavigateStep('tracking')}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-verified text-white text-[11px] font-bold shrink-0 hover:bg-emerald-800"
              >
                <span>Submit</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}

        {/* Dual 48px Accessible Approval Buttons */}
        <section className="relative pt-0.5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-ink-muted">
              Choose Consent Mode
            </span>
            <CalloutPin num={3} />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleApprove('tap')}
              className={`min-h-[48px] px-2.5 py-2 rounded-xl bg-verified text-white font-display font-bold text-[12.5px] flex items-center justify-center gap-1.5 shadow-sm hover:bg-emerald-800 transition-all ${
                consentGranted && approvalMethod === 'tap'
                  ? 'ring-2 ring-emerald-950/30'
                  : ''
              }`}
            >
              <Fingerprint className="w-4 h-4 shrink-0" />
              <span>Approve by tap</span>
            </button>

            <button
              type="button"
              onClick={() => handleApprove('voice')}
              className={`min-h-[48px] px-2.5 py-2 rounded-xl bg-primary text-white font-display font-bold text-[12.5px] flex items-center justify-center gap-1.5 shadow-sm hover:bg-primary-dark transition-all ${
                consentGranted && approvalMethod === 'voice'
                  ? 'ring-2 ring-cyan-950/30'
                  : ''
              }`}
            >
              <Mic className="w-4 h-4 shrink-0" />
              <span>Approve by voice</span>
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};
