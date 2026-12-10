import React from 'react';
import { X, RotateCcw, Sliders } from 'lucide-react';
import { useScenario } from '../../state/scenarioStore';
import { ScenarioToggles } from '../../fixtures/types';

const TOGGLE_META: { key: keyof ScenarioToggles; label: string; desc: string }[] = [
  {
    key: 'circularFlipped',
    label: 'circularFlipped',
    desc: 'Flip Dept. Circular (Jun 2025) vs Brochure (Apr 2024) outcome',
  },
  {
    key: 'undocumentedConflict',
    label: 'undocumentedConflict',
    desc: 'Show equal-rank conflict escalation to human officer',
  },
  {
    key: 'certExpired',
    label: 'certExpired',
    desc: 'Flag Income Certificate as EXPIRED + insert e-Mitra renewal step',
  },
  {
    key: 'bigPdf',
    label: 'bigPdf',
    desc: 'Show 6.8 MB → 1.4 MB automatic PDF compression recovery',
  },
  {
    key: 'digilockerFail',
    label: 'digilockerFail',
    desc: 'Simulate DigiLocker outage & fallback to device upload',
  },
  {
    key: 'portal503',
    label: 'portal503',
    desc: 'Show 503 Gateway Timeout -> idempotent retry recovery',
  },
  {
    key: 'tamperedAudit',
    label: 'tamperedAudit',
    desc: 'Corrupt Audit Row #14 to demonstrate SHA-256 chain detection',
  },
];

export const DemoDrawer: React.FC = () => {
  const {
    toggles,
    flipToggle,
    resetAll,
    drawerOpen,
    setDrawerOpen,
    isShotMode,
    language,
    setLanguage,
  } = useScenario();

  if (isShotMode) return null;

  return (
    <>
      {!drawerOpen && (
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="fixed bottom-4 right-4 z-50 inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-primary-dark text-white text-xs font-mono font-semibold shadow-elevated hover:bg-primary transition-colors border border-white/15"
          title="Press D to open Demo Controls"
        >
          <Sliders className="w-3.5 h-3.5 text-saffron" />
          <span>Demo Controls (D)</span>
        </button>
      )}

      {drawerOpen && (
        <div
          role="dialog"
          aria-label="Demo Scenario Controls"
          className="fixed bottom-4 right-4 z-50 w-[370px] max-w-[94vw] rounded-2xl bg-white border-2 border-primary shadow-phone p-4 text-ink"
        >
          <div className="flex items-center justify-between pb-3 border-b border-border">
            <div className="flex items-center gap-2">
              <Sliders className="w-4 h-4 text-primary" />
              <span className="font-display font-bold text-sm">
                Scenario Controls (Key: D)
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={resetAll}
                className="p-1.5 rounded-lg hover:bg-canvas text-ink-muted"
                title="Reset all toggles"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="p-1.5 rounded-lg hover:bg-canvas text-ink-muted"
                title="Close drawer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="py-3 border-b border-border flex items-center justify-between">
            <span className="text-xs font-semibold text-ink-muted">Language</span>
            <div className="inline-flex rounded-lg bg-canvas p-0.5 border border-border">
              {(['hi', 'hinglish', 'en'] as const).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLanguage(lang)}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold ${
                    language === lang
                      ? 'bg-primary text-white'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {lang === 'hi' ? 'हिन्दी' : lang === 'hinglish' ? 'Hinglish' : 'EN'}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-3 space-y-2 max-h-[340px] overflow-y-auto pr-1">
            {TOGGLE_META.map((item) => {
              const active = toggles[item.key];
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => flipToggle(item.key)}
                  className={`w-full text-left p-2.5 rounded-xl border transition-colors flex items-start justify-between gap-3 ${
                    active
                      ? 'bg-primary-soft border-primary/40'
                      : 'bg-canvas/60 border-border hover:bg-canvas'
                  }`}
                >
                  <div>
                    <div className="font-mono text-xs font-bold text-ink">
                      {item.label}
                    </div>
                    <div className="text-[11px] text-ink-muted mt-0.5">
                      {item.desc}
                    </div>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full font-mono text-[10px] font-bold shrink-0 ${
                      active
                        ? 'bg-primary text-white'
                        : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {active ? 'ON' : 'OFF'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
};
