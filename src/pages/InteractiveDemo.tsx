import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Smartphone,
  Monitor,
  GitBranch,
  ShieldCheck,
  FileSearch,
  BarChart3,
  Layers,
  ChevronLeft,
  ChevronRight,
  Sliders,
  Sparkles,
  Cog,
  UserCheck,
  Images,
  Volume2,
  VolumeX,
  Zap,
  RotateCcw,
} from 'lucide-react';
import { PrototypeRibbon } from '../components/ui/PrototypeRibbon';
import { PhoneViewport } from '../components/ui/PhoneFrame';
import { ActorChip } from '../components/ui/Badges';
import {
  PitchGuideOverlay,
  PitchMove,
  PitchMoveId,
} from '../components/ui/PitchGuideOverlay';
import { SmartNotificationBell } from '../components/ui/SmartNotificationBell';
import { formatINR, useScenario } from '../state/scenarioStore';
import { S03aVoiceIntake } from '../components/screens/S03aVoiceIntake';
import { S03bShortlist } from '../components/screens/S03bShortlist';
import { S03dDocuments } from '../components/screens/S03dDocuments';
import { S03eConsent } from '../components/screens/S03eConsent';
import { S05aTracking } from '../components/screens/S05aTracking';
import { S03cConflict } from '../components/screens/S03cConflict';
import { S05bOperatorConsole } from '../components/screens/S05bOperatorConsole';
import { S07aAuditChain } from '../components/screens/S07aAuditChain';
import { S07bSafetyBoard } from '../components/screens/S07bSafetyBoard';
import { S09EvalDashboard } from '../components/screens/S09EvalDashboard';
import { ArchitectureSvg } from '../components/diagrams/ArchitectureSvg';
import { WorkflowSvg } from '../components/diagrams/WorkflowSvg';

type CitizenStep = 'intake' | 'shortlist' | 'documents' | 'consent' | 'tracking';
type MainMode =
  | 'citizen'
  | 'conflict'
  | 'operator'
  | 'audit'
  | 'safety'
  | 'eval'
  | 'arch'
  | 'workflow';

const CITIZEN_STEPS: {
  id: CitizenStep;
  label: string;
  agent: string;
  actorType: 'LLM' | 'RULE' | 'HUMAN';
  summary: string;
}[] = [
  {
    id: 'intake',
    label: '1. Voice Intake',
    agent: 'Intake Agent (LLM)',
    actorType: 'LLM',
    summary:
      'Extracts structured slots from Hinglish speech and confirms annual income via mandatory read-back.',
  },
  {
    id: 'shortlist',
    label: '2. Shortlist & Rules',
    agent: 'Eligibility Verifier (JSONLogic)',
    actorType: 'RULE',
    summary:
      'Evaluates published criteria deterministically across 4 outcomes with clause IDs and verifiable counterfactuals.',
  },
  {
    id: 'documents',
    label: '3. Docs & Pre-Audit',
    agent: 'Document Agent (OCR + Rules)',
    actorType: 'LLM',
    summary:
      'Detects expired certificate (triggers e-Mitra renewal re-plan), compresses 6.8 MB PDF, and falls back if DigiLocker fails.',
  },
  {
    id: 'consent',
    label: '4. Consent Gate',
    agent: 'Human Approval Checkpoint',
    actorType: 'HUMAN',
    summary:
      'Shows destination, exact fields, and provenance. Only the Tracking Agent can submit once a consent token is issued.',
  },
  {
    id: 'tracking',
    label: '5. 503 Retry & Track',
    agent: 'Tracking Agent (No LLM)',
    actorType: 'RULE',
    summary:
      'Recovers from GovPortal 503 timeout using the same idempotency key and prepares an e-Mitra counter fallback.',
  },
];

export const InteractiveDemo: React.FC = () => {
  const [mode, setMode] = useState<MainMode>('citizen');
  const [step, setStep] = useState<CitizenStep>('intake');
  const [stageFocus, setStageFocus] = useState(false);
  const {
    language,
    setLanguage,
    toggles,
    flipToggle,
    setToggle,
    setDrawerOpen,
    declaredIncome,
    setDeclaredIncome,
    setReadbackConfirmed,
    voiceEnabled,
    setVoiceEnabled,
    liveAuditEntries,
    resetAll,
  } = useScenario();

  const currentIdx = CITIZEN_STEPS.findIndex((s) => s.id === step);
  const activeStepMeta = CITIZEN_STEPS[currentIdx];

  const activeMoveId: PitchMoveId =
    mode === 'conflict'
      ? 'conflict'
      : mode === 'operator'
      ? 'operator'
      : mode === 'audit'
      ? 'audit'
      : step;

  const handleSelectPitchMove = (move: PitchMove) => {
    setMode(move.targetMode);
    if (move.targetStep) {
      setStep(move.targetStep);
    }
  };

  const handlePitchQuickAction = (action: 'income85k' | 'tamper14' | 'portal503') => {
    if (action === 'income85k') {
      setDeclaredIncome(85000);
      setReadbackConfirmed(true);
      setToggle('circularFlipped', false);
      setMode('citizen');
      setStep('shortlist');
    } else if (action === 'portal503') {
      setToggle('portal503', true);
      setMode('citizen');
      setStep('tracking');
    } else if (action === 'tamper14') {
      flipToggle('tamperedAudit');
      setMode('audit');
    }
  };

  const handleStepNavigate = (target: string) => {
    if (
      target === 'intake' ||
      target === 'shortlist' ||
      target === 'documents' ||
      target === 'consent' ||
      target === 'tracking'
    ) {
      setStep(target);
      setMode('citizen');
    } else if (target === 'conflict') {
      setMode('conflict');
    } else if (target === 'operator') {
      setMode('operator');
    } else if (target === 'audit') {
      setMode('audit');
    }
  };

  const recentEvents = [...liveAuditEntries].slice(-5).reverse();

  const navButtons: { id: MainMode; label: string; icon: React.ReactNode }[] = [
    { id: 'citizen', label: 'Citizen Phone', icon: <Smartphone className="w-4 h-4" /> },
    { id: 'conflict', label: 'Conflict Check', icon: <FileSearch className="w-4 h-4" /> },
    { id: 'operator', label: 'Operator Console', icon: <Monitor className="w-4 h-4" /> },
    { id: 'audit', label: 'Audit Chain', icon: <ShieldCheck className="w-4 h-4" /> },
    { id: 'safety', label: 'Safety Board', icon: <Layers className="w-4 h-4" /> },
    { id: 'eval', label: 'Eval Targets', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'arch', label: 'Architecture', icon: <GitBranch className="w-4 h-4" /> },
    { id: 'workflow', label: 'Workflow Loop', icon: <GitBranch className="w-4 h-4" /> },
  ];

  return (
    <div
      className={`min-h-screen flex flex-col text-ink transition-colors ${
        stageFocus ? 'bg-[#EFE9DC]' : 'bg-canvas'
      }`}
    >
      <PrototypeRibbon rightTag="Live Pitch Prototype · Press D for Scenario Controls" />

      {/* Top Navigation Bar */}
      <header className="bg-white border-b border-border px-6 py-3 sticky top-0 z-40 shadow-sm">
        <div className="max-w-[1480px] mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-primary text-white font-display font-extrabold text-base flex items-center justify-center shadow-sm">
              SS
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display font-extrabold text-lg text-ink leading-none">
                  Scheme Saathi
                </span>
                <span className="px-2 py-0.5 rounded bg-primary-soft text-primary-dark font-mono text-[10px] font-bold">
                  GENISYS ’27 · PS 02
                </span>
              </div>
              <p className="text-[11px] text-ink-muted mt-0.5">
                {stageFocus ? 'Projector Stage Mode' : 'Live Pitch Sandbox'} · Farmer Persona (
                {formatINR(declaredIncome)} synthetic)
              </p>
            </div>
          </div>

          <nav className="flex flex-wrap items-center gap-1.5" aria-label="Prototype Views">
            {navButtons.map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setMode(btn.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                  mode === btn.id
                    ? 'bg-primary text-white shadow-sm'
                    : 'bg-canvas text-ink-muted hover:text-ink hover:bg-primary-soft/60 border border-border'
                }`}
              >
                {btn.icon}
                <span>{btn.label}</span>
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <SmartNotificationBell onNavigate={handleStepNavigate} />

            <button
              type="button"
              onClick={() => setVoiceEnabled(!voiceEnabled)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold transition-colors ${
                voiceEnabled
                  ? 'bg-verified-soft text-verified border-verified/40'
                  : 'bg-canvas text-ink-muted border-border'
              }`}
              title="Toggle browser spoken Hindi/Hinglish audio"
            >
              {voiceEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
              <span>{voiceEnabled ? 'Voice ON' : 'Muted'}</span>
            </button>

            <div className="inline-flex rounded-xl bg-canvas p-0.5 border border-border">
              {(['hi', 'hinglish', 'en'] as const).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLanguage(lang)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold ${
                    language === lang
                      ? 'bg-primary text-white'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {lang === 'hi' ? 'हिन्दी' : lang === 'hinglish' ? 'Hinglish' : 'EN'}
                </button>
              ))}
            </div>

            {!stageFocus && (
              <>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-saffron-soft text-saffron-dark border border-saffron/40 text-xs font-bold hover:bg-saffron hover:text-white transition-colors"
                >
                  <Sliders className="w-3.5 h-3.5" />
                  <span>Scenarios</span>
                </button>

                <Link
                  to="/gallery"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-primary-dark text-white text-xs font-bold hover:bg-primary transition-colors"
                >
                  <Images className="w-3.5 h-3.5" />
                  <span>Slides</span>
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Collapsible Live Pitch Mode Bar & 60s Tour Cue Strip */}
      <PitchGuideOverlay
        activeMoveId={activeMoveId}
        onSelectMove={handleSelectPitchMove}
        stageFocus={stageFocus}
        onToggleStageFocus={() => setStageFocus((prev) => !prev)}
        onQuickAction={handlePitchQuickAction}
        tamperedAudit={toggles.tamperedAudit}
      />

      {/* Main Content */}
      <main
        className={`flex-1 w-full mx-auto px-6 py-6 ${
          stageFocus ? 'max-w-[1200px] flex flex-col justify-center' : 'max-w-[1480px]'
        }`}
      >
        {mode === 'citizen' && (
          <div
            className={`grid grid-cols-1 lg:grid-cols-[440px_1fr] gap-8 ${
              stageFocus ? 'items-center' : 'items-start'
            }`}
          >
            {/* Realistic Phone Bezel */}
            <div className="flex flex-col items-center">
              <div className="p-3.5 rounded-[48px] bg-[#14232C] shadow-phone border-[3px] border-[#2C4654]">
                <div className="rounded-[34px] overflow-hidden bg-canvas border border-black/20">
                  <PhoneViewport>
                    {step === 'intake' && <S03aVoiceIntake onNavigateStep={handleStepNavigate} />}
                    {step === 'shortlist' && <S03bShortlist onNavigateStep={handleStepNavigate} />}
                    {step === 'documents' && <S03dDocuments onNavigateStep={handleStepNavigate} />}
                    {step === 'consent' && <S03eConsent onNavigateStep={handleStepNavigate} />}
                    {step === 'tracking' && <S05aTracking onNavigateStep={handleStepNavigate} />}
                  </PhoneViewport>
                </div>
              </div>
            </div>

            {/* Right Pitch Console & Live Execution Brain */}
            <div className="flex flex-col gap-4">
              {/* Stepper Pills (hidden in Stage Focus Mode to reduce clutter) */}
              {!stageFocus && (
                <div className="bg-white rounded-2xl border border-border shadow-card p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <h2 className="font-display font-bold text-lg text-ink">
                      Live Pitch Walkthrough — 5 Citizen Moves
                    </h2>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={resetAll}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-border bg-surface-warm text-xs font-semibold text-ink-muted hover:text-ink"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        Reset Pitch
                      </button>
                      <button
                        type="button"
                        disabled={currentIdx <= 0}
                        onClick={() => setStep(CITIZEN_STEPS[currentIdx - 1].id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-border bg-canvas text-xs font-semibold disabled:opacity-40"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        Prev
                      </button>
                      <button
                        type="button"
                        disabled={currentIdx >= CITIZEN_STEPS.length - 1}
                        onClick={() => setStep(CITIZEN_STEPS[currentIdx + 1].id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-primary text-white text-xs font-semibold disabled:opacity-40"
                      >
                        Next
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                    {CITIZEN_STEPS.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setStep(s.id)}
                        className={`p-3 rounded-xl border text-left transition-all ${
                          step === s.id
                            ? 'bg-primary text-white border-primary shadow-sm'
                            : 'bg-surface-warm border-border hover:border-primary/40 text-ink'
                        }`}
                      >
                        <div className="font-display font-bold text-xs">{s.label}</div>
                        <div
                          className={`text-[10px] mt-1 font-mono ${
                            step === s.id ? 'text-cyan-100' : 'text-ink-muted'
                          }`}
                        >
                          {s.actorType}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* 1-Click Live Pitch Scenarios */}
              <div className="bg-white rounded-2xl border-2 border-saffron/60 shadow-card p-5">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-saffron" />
                    <h3 className="font-display font-bold text-sm text-ink">
                      Stage Pitch Quick Triggers (Live Rule &amp; Failure Simulation)
                    </h3>
                  </div>
                  <span className="font-mono text-[11px] font-bold text-primary">
                    Declared Income: {formatINR(declaredIncome)}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setDeclaredIncome(85000);
                      setReadbackConfirmed(true);
                      setToggle('circularFlipped', false);
                      setStep('shortlist');
                    }}
                    className="p-3 rounded-xl bg-verified-soft border border-verified/40 text-left hover:bg-emerald-100 transition-colors"
                  >
                    <div className="font-display font-bold text-xs text-verified">
                      Test Income ₹85,000
                    </div>
                    <div className="text-[11px] text-ink-muted mt-0.5">
                      Live JSONLogic flips Kisan Support to ELIGIBLE
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setDeclaredIncome(120000);
                      setReadbackConfirmed(true);
                      setToggle('circularFlipped', false);
                      setStep('shortlist');
                    }}
                    className="p-3 rounded-xl bg-primary-soft border border-primary/30 text-left hover:bg-cyan-100 transition-colors"
                  >
                    <div className="font-display font-bold text-xs text-primary-dark">
                      Default Farmer ₹1,20,000
                    </div>
                    <div className="text-[11px] text-ink-muted mt-0.5">
                      Shows all 4 bounded verdicts side by side
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setToggle('portal503', true);
                      setStep('tracking');
                    }}
                    className="p-3 rounded-xl bg-saffron-soft border border-saffron/50 text-left hover:bg-amber-100 transition-colors"
                  >
                    <div className="font-display font-bold text-xs text-saffron-dark">
                      Jump to 503 Retry
                    </div>
                    <div className="text-[11px] text-ink-muted mt-0.5">
                      Click “Replay 503” inside phone to animate recovery
                    </div>
                  </button>
                </div>
              </div>

              {/* Active Step Agent Spotlight + Live Audit Feed */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                <div className="bg-white rounded-2xl border border-border shadow-card p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-ink-muted">
                      Active Orchestrator Node
                    </span>
                    <ActorChip type={activeStepMeta.actorType} label={activeStepMeta.agent} />
                  </div>
                  <h3 className="font-display font-extrabold text-lg text-ink">
                    {activeStepMeta.label}
                  </h3>
                  <p className="text-xs text-ink-muted mt-1.5 leading-relaxed">
                    {activeStepMeta.summary}
                  </p>

                  <div className="mt-4 space-y-2">
                    <div className="flex items-center gap-2 text-xs text-llm font-semibold">
                      <Sparkles className="w-3.5 h-3.5 shrink-0" />
                      <span>LLM only transcribes, reads OCR, and explains</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-rule font-semibold">
                      <Cog className="w-3.5 h-3.5 shrink-0" />
                      <span>JSONLogic &amp; idempotency keys stay deterministic</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-saffron-dark font-semibold">
                      <UserCheck className="w-3.5 h-3.5 shrink-0" />
                      <span>Humans approve consent, docs &amp; escalations</span>
                    </div>
                  </div>
                </div>

                {/* Live Append-Only Audit Trace */}
                <div className="bg-primary-dark text-white rounded-2xl border border-primary shadow-card p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-mono text-xs font-bold text-amber-300 uppercase tracking-wider">
                        Live Hash-Chained Audit Stream
                      </span>
                      <button
                        type="button"
                        onClick={() => setMode('audit')}
                        className="font-mono text-[10.5px] text-cyan-200 underline hover:text-white"
                      >
                        Inspect full ledger →
                      </button>
                    </div>
                    <div className="space-y-2">
                      {recentEvents.map((ev) => (
                        <div
                          key={`${ev.seq}-${ev.action}`}
                          className="rounded-xl bg-white/10 border border-white/10 px-3 py-2 font-mono text-[10.5px]"
                        >
                          <div className="flex items-center justify-between gap-2 text-cyan-200">
                            <span>
                              #{ev.seq} · {ev.actor} [{ev.actorType}]
                            </span>
                            <span>{ev.payloadHash}</span>
                          </div>
                          <div className="text-white font-semibold mt-0.5 truncate">
                            {ev.action}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Toggle Strip (hidden in Stage Focus Mode; use key D DemoDrawer instead) */}
              {!stageFocus && (
                <div className="bg-white rounded-2xl border border-border shadow-card p-4">
                  <div className="flex flex-wrap items-center gap-2">
                    {(
                      [
                        ['circularFlipped', 'Flip Circular (2024 vs 2025)'],
                        ['certExpired', 'Cert Expired'],
                        ['bigPdf', '6.8 MB PDF Compress'],
                        ['digilockerFail', 'DigiLocker Outage'],
                        ['portal503', 'Portal 503 Retry'],
                        ['tamperedAudit', 'Tamper Row #14'],
                      ] as const
                    ).map(([key, label]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => flipToggle(key)}
                        className={`px-3 py-1.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-2 transition-colors ${
                          toggles[key]
                            ? 'bg-primary text-white border-primary'
                            : 'bg-canvas border-border text-ink-muted hover:text-ink'
                        }`}
                      >
                        <span>{label}</span>
                        <span className="font-mono text-[10px] opacity-80">
                          {toggles[key] ? 'ON' : 'OFF'}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {mode !== 'citizen' && (
          <div className="rounded-2xl overflow-hidden border border-border shadow-elevated bg-white flex justify-center">
            <div className="w-full overflow-x-auto">
              {mode === 'conflict' && <S03cConflict />}
              {mode === 'operator' && <S05bOperatorConsole />}
              {mode === 'audit' && <S07aAuditChain />}
              {mode === 'safety' && <S07bSafetyBoard />}
              {mode === 'eval' && <S09EvalDashboard />}
              {mode === 'arch' && (
                <div className="w-full aspect-[16/9]">
                  <ArchitectureSvg />
                </div>
              )}
              {mode === 'workflow' && (
                <div className="w-full aspect-[16/9]">
                  <WorkflowSvg />
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
