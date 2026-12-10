import React, { useEffect, useState } from 'react';
import {
  Mic,
  Volume2,
  Play,
  Pause,
  CheckCircle2,
  RotateCcw,
  ArrowRight,
  Clock,
  Sparkles,
  Check,
} from 'lucide-react';
import { PrototypeRibbon } from '../ui/PrototypeRibbon';
import { ActorChip, SyntheticChip } from '../ui/Badges';
import { CalloutPin } from '../ui/CalloutPin';
import { formatINR, useScenario } from '../../state/scenarioStore';
import { CITIZEN_PROFILE, EXTRACTED_SLOTS, INTAKE_COPY } from '../../fixtures/citizenFlow';
import { Language } from '../../fixtures/types';

export interface CitizenScreenProps {
  onNavigateStep?: (step: string) => void;
}

const WAVEFORM_BARS = [10, 18, 26, 16, 28, 22, 14, 24, 30, 18, 12, 22, 26, 15, 20, 12];

const LANG_OPTIONS: { id: Language; label: string }[] = [
  { id: 'hi', label: 'हिन्दी' },
  { id: 'hinglish', label: 'Hinglish' },
  { id: 'en', label: 'EN' },
];

const INCOME_PRESETS = [85000, 120000, 280000];

export const S03aVoiceIntake: React.FC<CitizenScreenProps> = ({ onNavigateStep }) => {
  const {
    language,
    setLanguage,
    readbackConfirmed,
    setReadbackConfirmed,
    declaredIncome,
    setDeclaredIncome,
    speakText,
    appendAuditEvent,
    isShotMode,
  } = useScenario();

  const [playingVoice, setPlayingVoice] = useState(false);
  const [playingReadback, setPlayingReadback] = useState(false);
  const [micActive, setMicActive] = useState(false);
  const [editingIncome, setEditingIncome] = useState(false);
  const [customIncomeDraft, setCustomIncomeDraft] = useState(String(declaredIncome));
  const [typedLength, setTypedLength] = useState<number | null>(null);

  const copy = INTAKE_COPY[language];
  const incomeFormatted = formatINR(declaredIncome);

  const localizedReadback =
    language === 'hi'
      ? `मैंने यह सुना: सालाना आय ${incomeFormatted} (Synthetic)। क्या यह सही है?`
      : language === 'en'
      ? `I heard: annual household income ${incomeFormatted} (Synthetic). Is this correct?`
      : `Maine yeh suna: saalana aay ${incomeFormatted} (Synthetic). Sahi hai?`;

  // Simulate live Hinglish voice streaming when mic button is tapped
  useEffect(() => {
    if (!micActive || isShotMode) return;
    setTypedLength(0);
    const fullLen = copy.voiceUtterance.length;
    const interval = setInterval(() => {
      setTypedLength((prev) => {
        const next = (prev ?? 0) + 5;
        if (next >= fullLen) {
          clearInterval(interval);
          setTimeout(() => {
            setMicActive(false);
            setTypedLength(null);
            appendAuditEvent('Intake Agent', 'LLM', 'VOICE_TRANSCRIPT_STREAMED');
            speakText(localizedReadback, language);
          }, 350);
          return fullLen;
        }
        return next;
      });
    }, 55);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [micActive]);

  const handleTogglePlayVoice = () => {
    const next = !playingVoice;
    setPlayingVoice(next);
    if (next) {
      speakText(copy.voiceUtterance, language);
      setTimeout(() => setPlayingVoice(false), 3800);
    } else if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const handleToggleReadbackAudio = () => {
    const next = !playingReadback;
    setPlayingReadback(next);
    if (next) {
      speakText(localizedReadback, language);
      setTimeout(() => setPlayingReadback(false), 3600);
    } else if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const handleSelectIncome = (val: number) => {
    setDeclaredIncome(val);
    setCustomIncomeDraft(String(val));
    setEditingIncome(false);
    setReadbackConfirmed(true);
    speakText(
      language === 'hi'
        ? `आय अपडेट की गई: ${formatINR(val)}`
        : `Updated annual income to ${formatINR(val)}`,
      language
    );
  };

  const handleApplyCustomIncome = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Number(customIncomeDraft.replace(/[^0-9]/g, ''));
    if (num > 0) {
      handleSelectIncome(num);
    }
  };

  const displayedUtterance =
    typedLength !== null ? copy.voiceUtterance.slice(0, typedLength) : copy.voiceUtterance;

  return (
    <div className="flex-1 flex flex-col h-full bg-canvas text-ink overflow-hidden">
      <PrototypeRibbon compact rightTag="Simulated chat" />

      {/* Rich Deep-Teal Header */}
      <header className="bg-primary text-white px-3.5 py-2.5 shrink-0 shadow-sm">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display font-bold text-base leading-tight tracking-tight">
                Scheme Saathi
              </h1>
              <span className="px-1.5 py-0.5 rounded bg-white/15 font-mono text-[9px] text-cyan-100">
                {CITIZEN_PROFILE.maskedAadhaar}
              </span>
            </div>
            <p className="text-[11px] text-cyan-100 mt-0.5">{copy.headerSubtitle}</p>
          </div>

          {/* 3-Way Language Toggle */}
          <div
            className="inline-flex rounded-lg bg-primary-dark/80 p-0.5 border border-white/15 shrink-0"
            role="group"
            aria-label="Language toggle"
          >
            {LANG_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setLanguage(opt.id)}
                className={`px-2 py-1 rounded-md text-[10px] font-semibold transition-colors min-h-[28px] ${
                  language === opt.id
                    ? 'bg-saffron text-white shadow-sm'
                    : 'text-cyan-100 hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-2 flex items-center justify-between gap-2">
          <ActorChip type="LLM" label="Intake Agent (LLM)" />
          <SyntheticChip label="SYNTHETIC CASE" />
        </div>
      </header>

      {/* Scrollable Main Content */}
      <main className="flex-1 overflow-y-auto px-3 py-2.5 space-y-2.5">
        {/* WhatsApp-style Citizen Voice Bubble */}
        <section className="relative">
          <div className="flex justify-end">
            <div className="w-[94%] rounded-2xl rounded-tr-sm bg-[#E2F5EA] border border-emerald-400/70 px-3 py-2 shadow-card">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleTogglePlayVoice}
                    aria-label={
                      playingVoice ? 'Pause citizen voice message' : 'Play citizen voice message'
                    }
                    className="w-8 h-8 rounded-full bg-verified text-white flex items-center justify-center shrink-0 shadow-sm hover:bg-emerald-800 transition-colors"
                  >
                    {playingVoice ? (
                      <Pause className="w-3.5 h-3.5" />
                    ) : (
                      <Play className="w-3.5 h-3.5 ml-0.5" />
                    )}
                  </button>
                  {/* Audio Waveform Bars */}
                  <div className="flex items-center gap-[3px] h-6" aria-hidden="true">
                    {WAVEFORM_BARS.map((h, i) => (
                      <span
                        key={i}
                        style={{
                          height: `${Math.max(
                            6,
                            Math.round(
                              (playingVoice || micActive ? ((h + i * 3) % 28) + 6 : h) * 0.72
                            )
                          )}px`,
                        }}
                        className={`w-[3px] rounded-full transition-all ${
                          (playingVoice || micActive) && i % 2 === 0
                            ? 'bg-saffron'
                            : i < 9
                            ? 'bg-verified'
                            : 'bg-emerald-600/35'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-mono text-[10px] font-semibold text-verified">
                    {micActive ? 'LIVE' : '0:07'}
                  </span>
                </div>
                <CalloutPin num={1} />
              </div>

              <p className="text-[12.5px] leading-snug font-semibold text-ink">
                “{displayedUtterance}
                {micActive && <span className="inline-block w-1.5 h-3.5 bg-saffron ml-0.5 align-middle" />}”
              </p>
              <div className="mt-1 flex items-center justify-between text-[10px] text-emerald-900/75 font-mono">
                <span>Citizen Voice · {CITIZEN_PROFILE.name}</span>
                <span>10:12 AM</span>
              </div>
            </div>
          </div>
        </section>

        {/* Facts Understood 2x2 Grid */}
        <section className="relative bg-white rounded-card border border-border px-3 py-2.5 shadow-card">
          <div className="flex items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-llm shrink-0" />
              <h2 className="font-display font-bold text-[12px] text-ink">
                {copy.factsTitle}
              </h2>
            </div>
            <CalloutPin num={2} />
          </div>

          <div className="grid grid-cols-2 gap-2">
            {EXTRACTED_SLOTS.map((slot) => {
              const isIncomeConfirmed = slot.key === 'income' && readbackConfirmed;
              const isCaptured = slot.status === 'captured' || isIncomeConfirmed;
              const displayValue = isIncomeConfirmed
                ? `${incomeFormatted}/yr (Synthetic)`
                : slot.value[language];
              const pct = isIncomeConfirmed
                ? 100
                : slot.confidence !== null
                ? Math.round(slot.confidence * 100)
                : 0;

              return (
                <div
                  key={slot.key}
                  className={`rounded-xl px-2.5 py-2 border ${
                    isCaptured
                      ? 'bg-surface-warm border-border'
                      : 'bg-saffron-soft/70 border-saffron/60'
                  }`}
                >
                  <div className="flex items-start justify-between gap-1">
                    <span className="text-[9.5px] font-semibold text-ink-muted leading-tight">
                      {slot.label[language]}
                    </span>
                    <span
                      className={`font-mono text-[9.5px] font-bold tabular-nums shrink-0 ${
                        isCaptured ? 'text-verified' : 'text-saffron-dark'
                      }`}
                    >
                      {isIncomeConfirmed
                        ? 'Confirmed'
                        : slot.confidence !== null
                        ? slot.confidence.toFixed(2)
                        : 'Pending'}
                    </span>
                  </div>

                  <div className="text-[11px] font-bold text-ink mt-1 leading-snug">
                    {displayValue}
                  </div>

                  <div className="mt-1.5 h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        isCaptured ? 'bg-verified' : 'bg-saffron w-1/4'
                      }`}
                      style={isCaptured ? { width: `${pct}%` } : undefined}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Mandatory Saffron Read-Back Verification Card */}
        <section className="relative rounded-card bg-saffron-soft border-2 border-saffron px-3 py-2.5 shadow-card">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold uppercase tracking-wider text-saffron-dark">
              <Clock className="w-3 h-3 shrink-0" />
              {copy.readbackHeader}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleToggleReadbackAudio}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold border transition-colors ${
                  playingReadback
                    ? 'bg-saffron text-white border-saffron-dark'
                    : 'bg-white text-saffron-dark border-saffron/60 hover:bg-amber-50'
                }`}
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>{playingReadback ? 'Speaking...' : copy.listenLabel}</span>
              </button>
              <CalloutPin num={3} />
            </div>
          </div>

          <p className="mt-2 font-display font-extrabold text-[15px] leading-snug text-ink">
            “{localizedReadback}”
          </p>

          {/* Interactive Income Correction Panel when "Nahi, badlo" is clicked */}
          {editingIncome && (
            <div className="mt-2 rounded-xl bg-white border border-saffron p-2.5 space-y-2">
              <div className="text-[10.5px] font-bold text-saffron-dark">
                Select or enter annual household income (Synthetic — recomputes rules live):
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {INCOME_PRESETS.map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => handleSelectIncome(amt)}
                    className={`py-1.5 px-1.5 rounded-lg font-mono text-[10.5px] font-bold border transition-colors ${
                      declaredIncome === amt
                        ? 'bg-primary text-white border-primary'
                        : 'bg-surface-warm text-ink border-border hover:border-primary'
                    }`}
                  >
                    {formatINR(amt)}
                  </button>
                ))}
              </div>
              <form onSubmit={handleApplyCustomIncome} className="flex items-center gap-1.5">
                <input
                  type="text"
                  value={customIncomeDraft}
                  onChange={(e) => setCustomIncomeDraft(e.target.value)}
                  aria-label="Custom annual income in rupees"
                  className="flex-1 px-2 py-1.5 rounded-lg border border-border font-mono text-xs bg-white text-ink"
                  placeholder="e.g. 95000"
                />
                <button
                  type="submit"
                  className="px-2.5 py-1.5 rounded-lg bg-primary text-white text-xs font-bold inline-flex items-center gap-1"
                >
                  <Check className="w-3.5 h-3.5" />
                  Set
                </button>
              </form>
            </div>
          )}

          {readbackConfirmed && !editingIncome && (
            <div className="mt-2 flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl bg-verified-soft border border-verified/40 text-verified">
              <div className="flex items-center gap-1.5 text-[11px] font-bold">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Confirmed · {incomeFormatted} (Synthetic)</span>
              </div>
              {onNavigateStep && (
                <button
                  type="button"
                  onClick={() => onNavigateStep('shortlist')}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-verified text-white text-[10.5px] font-bold shrink-0 hover:bg-emerald-800"
                >
                  <span>Check Schemes</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              )}
            </div>
          )}

          <div className="mt-2.5 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setEditingIncome(false);
                setReadbackConfirmed(true);
              }}
              className={`min-h-[44px] px-3 py-2 rounded-xl font-display font-bold text-[13px] flex items-center justify-center gap-1.5 transition-all shadow-sm ${
                readbackConfirmed
                  ? 'bg-verified text-white ring-2 ring-emerald-900/20'
                  : 'bg-verified text-white hover:bg-emerald-800'
              }`}
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{copy.btnYes}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setReadbackConfirmed(false);
                setEditingIncome((prev) => !prev);
              }}
              className="min-h-[44px] px-3 py-2 rounded-xl font-display font-bold text-[13px] bg-white border-2 border-saffron text-saffron-dark hover:bg-amber-50 flex items-center justify-center gap-1.5 transition-colors"
            >
              <RotateCcw className="w-4 h-4 shrink-0" />
              <span>{copy.btnNo}</span>
            </button>
          </div>
        </section>
      </main>

      {/* Sticky Bottom Mic Bar */}
      <footer className="shrink-0 bg-white border-t border-border px-3.5 py-2 flex items-center justify-between gap-3">
        <div className="text-[11px] text-ink-muted leading-tight">
          <div className="font-bold text-ink">{copy.micPrompt}</div>
          <div className="text-[10px] font-mono">
            {micActive
              ? 'Streaming Hinglish speech (Simulated)...'
              : 'Tap mic to simulate live voice capture'}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setMicActive((prev) => !prev)}
          aria-label={copy.micPrompt}
          className={`w-14 h-14 min-w-[56px] min-h-[56px] rounded-full flex items-center justify-center text-white shadow-elevated transition-transform active:scale-95 shrink-0 ${
            micActive
              ? 'bg-saffron ring-4 ring-saffron-soft animate-pulse'
              : 'bg-primary hover:bg-primary-dark'
          }`}
        >
          <Mic className="w-6 h-6" />
        </button>
      </footer>
    </div>
  );
};
