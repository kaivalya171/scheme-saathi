import React, { useEffect, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Clock,
  Maximize2,
  Mic,
  Minimize2,
  Pause,
  Play,
  Presentation,
  RotateCcw,
  SkipBack,
  SkipForward,
  Sparkles,
  Volume2,
  Zap,
} from 'lucide-react';
import { useScenario } from '../../state/scenarioStore';
import { ActorChip } from './Badges';
import { ActorType } from '../../fixtures/types';

export type PitchMoveId =
  | 'intake'
  | 'shortlist'
  | 'conflict'
  | 'documents'
  | 'consent'
  | 'tracking'
  | 'operator'
  | 'audit';

export interface PitchMove {
  id: PitchMoveId;
  stepNumber: number;
  shortLabel: string;
  title: string;
  targetMode: 'citizen' | 'conflict' | 'operator' | 'audit';
  targetStep?: 'intake' | 'shortlist' | 'documents' | 'consent' | 'tracking';
  durationSec: number;
  timeRange: string;
  actorType: ActorType;
  actorLabel: string;
  hinglishCue: string;
  englishCue: string;
  clickHint: string;
}

export const PITCH_TOUR_MOVES: PitchMove[] = [
  {
    id: 'intake',
    stepNumber: 1,
    shortLabel: 'Intake',
    title: '1. Voice Intake & Income Read-Back',
    targetMode: 'citizen',
    targetStep: 'intake',
    durationSec: 8,
    timeRange: '0:00–0:08',
    actorType: 'LLM',
    actorLabel: 'Intake Agent (LLM)',
    hinglishCue:
      'Dekho, Ramesh ne Hinglish mein bola — LLM ne sirf structured slots nikale aur ₹1,20,000 bolkar read-back verify kiya; koi verdict nahi diya.',
    englishCue:
      'Voice-first Hinglish intake extracts structured slots and enforces mandatory spoken read-back before any eligibility rule runs.',
    clickHint: 'Tap "Haan, sahi" → "Check Eligible Schemes" inside the phone',
  },
  {
    id: 'shortlist',
    stepNumber: 2,
    shortLabel: 'Shortlist',
    title: '2. Deterministic Shortlist & Counterfactuals',
    targetMode: 'citizen',
    targetStep: 'shortlist',
    durationSec: 8,
    timeRange: '0:08–0:16',
    actorType: 'RULE',
    actorLabel: 'Eligibility Verifier (JSONLogic)',
    hinglishCue:
      'Yahan faisla LLM nahi, reviewed JSONLogic deta hai — 4 bounded outcomes, exact clause ID, aur "What would change this" counterfactual ke saath.',
    englishCue:
      'Deterministic JSONLogic assigns 4 bounded verdicts (ELIGIBLE, NOT_CURRENTLY_MATCHED, NEEDS_INFO, SOURCE_CONFLICT) with clause provenance.',
    clickHint: 'Click "Test Income ₹85,000" to flip Kisan Support live, or inspect cards',
  },
  {
    id: 'conflict',
    stepNumber: 3,
    shortLabel: 'Conflict',
    title: '3. Authority Ladder Conflict Resolution',
    targetMode: 'conflict',
    durationSec: 8,
    timeRange: '0:16–0:24',
    actorType: 'RULE',
    actorLabel: 'Authority Resolver',
    hinglishCue:
      '2024 brochure ₹1.5L bolta hai, June 2025 circular ₹1.0L — Authority Ladder (Gazette > Circular > Brochure) stale rule supersede karta hai.',
    englishCue:
      'Authority Ladder resolves stale brochures against newer circulars and escalates undocumented equal-rank ties to human officers.',
    clickHint: 'Use "Flip Circular" or "Undocumented Conflict" to demo escalation',
  },
  {
    id: 'documents',
    stepNumber: 4,
    shortLabel: 'Docs',
    title: '4. Document Pre-Audit & e-Mitra Re-Plan',
    targetMode: 'citizen',
    targetStep: 'documents',
    durationSec: 8,
    timeRange: '0:24–0:32',
    actorType: 'LLM',
    actorLabel: 'Document Agent (OCR + Rules)',
    hinglishCue:
      'Submit se pehle hi expired income certificate aur 6.8 MB PDF pakad liya — auto-compress 1.4 MB aur e-Mitra renewal re-plan insert hua.',
    englishCue:
      'Pre-submission audit catches expired certificates, compresses 6.8 MB scans to 1.4 MB, and handles DigiLocker 504 fallback.',
    clickHint: 'Click "DigiLocker (Simulated)" or "Renew at e-Mitra" in the phone',
  },
  {
    id: 'consent',
    stepNumber: 5,
    shortLabel: 'Consent',
    title: '5. Explicit Consent Receipt Gate',
    targetMode: 'citizen',
    targetStep: 'consent',
    durationSec: 7,
    timeRange: '0:32–0:39',
    actorType: 'HUMAN',
    actorLabel: 'Human Approval Checkpoint',
    hinglishCue:
      'Bina citizen ke signed consent token ke Tracking Agent ek byte bhi portal par nahi bhej sakta — destination aur fields saaf dikhte hain.',
    englishCue:
      'Hard consent checkpoint displays destination, shared fields, and provenance; submission stays locked until a consent token is signed.',
    clickHint: 'Tap "Bolkar Manzoori Dein (Haan Bhejo)" inside the phone',
  },
  {
    id: 'tracking',
    stepNumber: 6,
    shortLabel: '503 Track',
    title: '6. Idempotent 503 Retry & Counter Handoff',
    targetMode: 'citizen',
    targetStep: 'tracking',
    durationSec: 8,
    timeRange: '0:39–0:47',
    actorType: 'RULE',
    actorLabel: 'Tracking Agent (No LLM)',
    hinglishCue:
      'GovPortal 503 timeout aaya toh Tracking Agent same idempotency key se retry karta hai — zero duplicate form, plus e-Mitra counter slip.',
    englishCue:
      'Deterministic Tracking Agent recovers from GovPortal 503 timeouts with one idempotency key (zero duplicates) and offline e-Mitra fallback.',
    clickHint: 'Tap "Replay 503" inside the phone to animate idempotent recovery',
  },
  {
    id: 'operator',
    stepNumber: 7,
    shortLabel: 'Operator',
    title: '7. Masked CSC / e-Mitra Operator Console',
    targetMode: 'operator',
    durationSec: 7,
    timeRange: '0:47–0:54',
    actorType: 'HUMAN',
    actorLabel: 'CSC Operator Workbench',
    hinglishCue:
      'e-Mitra operator ko masked ID aur pre-audit alerts milte hain, par JSONLogic verdicts locked hain — koi unauthorized override nahi ho sakta.',
    englishCue:
      'Masked operator workbench syncs live audit events and counter status while locking deterministic eligibility verdicts against overrides.',
    clickHint: 'Update counter status or click "Send Handoff Slip to e-Mitra"',
  },
  {
    id: 'audit',
    stepNumber: 8,
    shortLabel: 'Audit Tamper',
    title: '8. Hash-Chained Audit & Row #14 Tamper',
    targetMode: 'audit',
    durationSec: 6,
    timeRange: '0:54–1:00',
    actorType: 'SYSTEM',
    actorLabel: 'SHA-256 Audit Ledger',
    hinglishCue:
      'Har LLM, Rule aur Human action SHA-256 hash chain mein logged hai — Row #14 tamper karte hi broken link turant highlight hota hai.',
    englishCue:
      'Append-only hash-chained ledger logs every actor action; tampering Row #14 immediately surfaces a broken hash verification link.',
    clickHint: 'Click "Toggle Row #14 Tamper" to verify tamper detection live',
  },
];

interface PitchGuideOverlayProps {
  activeMoveId: PitchMoveId;
  onSelectMove: (move: PitchMove) => void;
  stageFocus: boolean;
  onToggleStageFocus: () => void;
  onQuickAction: (action: 'income85k' | 'tamper14' | 'portal503') => void;
  tamperedAudit: boolean;
}

export const PitchGuideOverlay: React.FC<PitchGuideOverlayProps> = ({
  activeMoveId,
  onSelectMove,
  stageFocus,
  onToggleStageFocus,
  onQuickAction,
  tamperedAudit,
}) => {
  const { isShotMode, voiceEnabled, setVoiceEnabled, speakText, language } = useScenario();
  const [expanded, setExpanded] = useState(false);
  const [autoPlaying, setAutoPlaying] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(8);
  const [ttsAvailable, setTtsAvailable] = useState(false);
  const [micStatus, setMicStatus] = useState<'idle' | 'ready' | 'sim'>('idle');

  const activeIdx = Math.max(
    0,
    PITCH_TOUR_MOVES.findIndex((m) => m.id === activeMoveId)
  );
  const activeMove = PITCH_TOUR_MOVES[activeIdx] || PITCH_TOUR_MOVES[0];

  useEffect(() => {
    if (typeof window === 'undefined') return;
    setTtsAvailable('speechSynthesis' in window);
  }, []);

  useEffect(() => {
    setSecondsLeft(activeMove.durationSec);
  }, [activeMove.id, activeMove.durationSec]);

  useEffect(() => {
    if (!autoPlaying) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          const nextIdx = activeIdx + 1;
          if (nextIdx >= PITCH_TOUR_MOVES.length) {
            setAutoPlaying(false);
            return 0;
          }
          const nextMove = PITCH_TOUR_MOVES[nextIdx];
          onSelectMove(nextMove);
          return nextMove.durationSec;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [autoPlaying, activeIdx, onSelectMove]);

  if (isShotMode) return null;

  const handlePlayNext = () => {
    const nextIdx = activeIdx >= PITCH_TOUR_MOVES.length - 1 ? 0 : activeIdx + 1;
    const nextMove = PITCH_TOUR_MOVES[nextIdx];
    onSelectMove(nextMove);
  };

  const handlePlayPrev = () => {
    const prevIdx = Math.max(0, activeIdx - 1);
    onSelectMove(PITCH_TOUR_MOVES[prevIdx]);
  };

  const handleSpeakCue = () => {
    const line = language === 'en' ? activeMove.englishCue : activeMove.hinglishCue;
    if (!voiceEnabled) {
      setVoiceEnabled(true);
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(line);
        utter.lang = language === 'en' ? 'en-IN' : 'hi-IN';
        utter.rate = 0.96;
        window.speechSynthesis.speak(utter);
      } catch {
        // ignore synthesis failures in restricted environments
      }
    } else {
      speakText(line, language);
    }
  };

  const handleTestMic = () => {
    if (typeof window === 'undefined') {
      setMicStatus('sim');
      return;
    }
    const hasSpeechRecognition =
      'SpeechRecognition' in window || 'webkitSpeechRecognition' in window;
    setMicStatus(hasSpeechRecognition ? 'ready' : 'sim');
  };

  const handleToggleTourDrawer = () => {
    setExpanded((prev) => !prev);
  };

  const handleToggleAutoPlay = () => {
    if (!expanded) setExpanded(true);
    if (!autoPlaying && activeIdx >= PITCH_TOUR_MOVES.length - 1) {
      onSelectMove(PITCH_TOUR_MOVES[0]);
    }
    setAutoPlaying((prev) => !prev);
  };

  return (
    <section
      aria-label="Live Pitch Mode Bar"
      className="bg-white/95 backdrop-blur border-b border-border shadow-sm z-30"
    >
      <div className="max-w-[1480px] mx-auto px-6 py-2.5">
        {/* Compact Cue Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary-dark text-white font-mono text-[10.5px] font-bold tracking-wide">
              <Presentation className="w-3.5 h-3.5 text-saffron" />
              <span>LIVE PITCH MODE</span>
            </span>

            <button
              type="button"
              onClick={handleToggleTourDrawer}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition-colors ${
                expanded
                  ? 'bg-saffron-soft text-saffron-dark border-saffron/50'
                  : 'bg-surface-warm text-ink border-border hover:border-primary/40'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-saffron" />
              <span>Guided 60s Pitch Tour</span>
              <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-white border border-border text-ink-muted">
                {activeIdx + 1}/8 · {activeMove.shortLabel}
              </span>
              {expanded ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>

            <button
              type="button"
              onClick={handlePlayNext}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-primary text-white text-xs font-bold hover:bg-primary-dark transition-colors shadow-sm"
            >
              <SkipForward className="w-3.5 h-3.5" />
              <span>
                {activeIdx >= PITCH_TOUR_MOVES.length - 1
                  ? 'Restart Tour'
                  : 'Play Next Move'}
              </span>
            </button>

            <button
              type="button"
              onClick={handleToggleAutoPlay}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-semibold transition-colors ${
                autoPlaying
                  ? 'bg-conflict-soft text-conflict border-conflict/40'
                  : 'bg-canvas text-ink-muted border-border hover:text-ink'
              }`}
            >
              {autoPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>Pause ({secondsLeft}s)</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>Auto-Tour (60s)</span>
                </>
              )}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Web Speech Status + Speak Cue / Test Mic */}
            <div
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-canvas border border-border text-[11px]"
              title="Browser Web Speech Synthesis & Microphone check"
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  ttsAvailable ? 'bg-verified' : 'bg-saffron'
                }`}
              />
              <span className="font-mono font-semibold text-ink-muted">
                {ttsAvailable ? 'Web Speech: Ready' : 'Web Speech: Sim Mode'}
              </span>
            </div>

            <button
              type="button"
              onClick={handleSpeakCue}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-verified-soft text-verified border border-verified/40 text-xs font-bold hover:bg-emerald-100 transition-colors"
              title="Read current pitch talking point aloud via Web Speech"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>Speak Cue</span>
            </button>

            <button
              type="button"
              onClick={handleTestMic}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-semibold transition-colors ${
                micStatus === 'ready'
                  ? 'bg-verified-soft text-verified border-verified/40'
                  : micStatus === 'sim'
                  ? 'bg-saffron-soft text-saffron-dark border-saffron/40'
                  : 'bg-canvas text-ink-muted border-border hover:text-ink'
              }`}
              title="Check Web SpeechRecognition / Mic availability"
            >
              <Mic className="w-3.5 h-3.5" />
              <span>
                {micStatus === 'ready'
                  ? 'Mic: Ready'
                  : micStatus === 'sim'
                  ? 'Mic: Sim Ready'
                  : 'Test Mic'}
              </span>
            </button>

            <button
              type="button"
              onClick={onToggleStageFocus}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition-colors ${
                stageFocus
                  ? 'bg-saffron text-white border-saffron shadow-sm'
                  : 'bg-primary-soft text-primary-dark border-primary/30 hover:bg-primary hover:text-white'
              }`}
            >
              {stageFocus ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5" />
                  <span>Exit Stage Focus</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Stage Focus Mode</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Expanded Guided 60s Pitch Tour Stepper + Cue Card */}
        {expanded && (
          <div className="mt-3 pt-3 border-t border-border space-y-3">
            {/* 8-Move Timeline */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-1.5">
              {PITCH_TOUR_MOVES.map((move, idx) => {
                const isCurrent = idx === activeIdx;
                const isVisited = idx < activeIdx;
                return (
                  <button
                    key={move.id}
                    type="button"
                    onClick={() => onSelectMove(move)}
                    className={`px-2.5 py-2 rounded-xl border text-left transition-all ${
                      isCurrent
                        ? 'bg-primary text-white border-primary shadow-sm'
                        : isVisited
                        ? 'bg-verified-soft/70 text-verified border-verified/30 hover:bg-verified-soft'
                        : 'bg-surface-warm text-ink border-border hover:border-primary/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-display font-bold text-[11px] truncate">
                        {move.stepNumber}. {move.shortLabel}
                      </span>
                      <span
                        className={`font-mono text-[9.5px] ${
                          isCurrent ? 'text-cyan-100' : 'text-ink-muted'
                        }`}
                      >
                        {move.timeRange}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Cue Card */}
            <div className="rounded-2xl bg-surface-warm border border-border p-4 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-4 items-center">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-display font-extrabold text-sm text-ink">
                    {activeMove.title}
                  </span>
                  <ActorChip type={activeMove.actorType} label={activeMove.actorLabel} />
                  <span className="inline-flex items-center gap-1 font-mono text-[10.5px] text-ink-muted px-2 py-0.5 rounded bg-white border border-border">
                    <Clock className="w-3 h-3 text-saffron" />
                    {activeMove.timeRange} ({activeMove.durationSec}s)
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  <div className="rounded-xl bg-white border border-border px-3 py-2">
                    <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-saffron-dark">
                      Hinglish Stage Line (Speak Aloud)
                    </div>
                    <p className="text-xs text-ink font-medium mt-1 leading-relaxed">
                      “{activeMove.hinglishCue}”
                    </p>
                  </div>
                  <div className="rounded-xl bg-white border border-border px-3 py-2">
                    <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-primary">
                      English Judge Takeaway · Live Click
                    </div>
                    <p className="text-xs text-ink-muted mt-1 leading-relaxed">
                      {activeMove.englishCue}
                    </p>
                    <p className="text-[11px] font-semibold text-verified mt-1">
                      Next tap: {activeMove.clickHint}
                    </p>
                  </div>
                </div>
              </div>

              {/* Cue Card Controls */}
              <div className="flex flex-row lg:flex-col items-stretch gap-2 shrink-0">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={activeIdx <= 0}
                    onClick={handlePlayPrev}
                    className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl border border-border bg-white text-xs font-semibold text-ink disabled:opacity-40 hover:bg-canvas"
                  >
                    <SkipBack className="w-3.5 h-3.5" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={handlePlayNext}
                    className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl bg-primary text-white text-xs font-bold hover:bg-primary-dark"
                  >
                    <span>
                      {activeIdx >= PITCH_TOUR_MOVES.length - 1 ? 'Restart' : 'Next'}
                    </span>
                    <SkipForward className="w-3.5 h-3.5" />
                  </button>
                </div>

                {activeMove.id === 'shortlist' && (
                  <button
                    type="button"
                    onClick={() => onQuickAction('income85k')}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-verified-soft border border-verified/40 text-verified text-xs font-bold hover:bg-emerald-100"
                  >
                    <Zap className="w-3.5 h-3.5" />
                    <span>Apply ₹85,000 Preset</span>
                  </button>
                )}

                {activeMove.id === 'tracking' && (
                  <button
                    type="button"
                    onClick={() => onQuickAction('portal503')}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-saffron-soft border border-saffron/40 text-saffron-dark text-xs font-bold hover:bg-amber-100"
                  >
                    <Zap className="w-3.5 h-3.5" />
                    <span>Ensure 503 Active</span>
                  </button>
                )}

                {activeMove.id === 'audit' && (
                  <button
                    type="button"
                    onClick={() => onQuickAction('tamper14')}
                    className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold ${
                      tamperedAudit
                        ? 'bg-conflict text-white border-conflict'
                        : 'bg-conflict-soft text-conflict border-conflict/40 hover:bg-red-100'
                    }`}
                  >
                    <Zap className="w-3.5 h-3.5" />
                    <span>
                      {tamperedAudit ? 'Restore Row #14' : 'Tamper Row #14'}
                    </span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setAutoPlaying(false);
                    onSelectMove(PITCH_TOUR_MOVES[0]);
                  }}
                  className="inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-xl border border-border bg-white text-[11px] font-semibold text-ink-muted hover:text-ink"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset Tour to #1</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
