import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Copy,
  Check,
  ExternalLink,
  Tag,
  Monitor,
  Smartphone,
  GitBranch,
  Play,
  Layers,
} from 'lucide-react';
import { SHOTS_CATALOG } from '../fixtures/shots';
import { PrototypeRibbon } from '../components/ui/PrototypeRibbon';

export const GalleryPage: React.FC = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, caption: string) => {
    navigator.clipboard?.writeText(caption);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1600);
  };

  const kindIcon = (kind: string) => {
    if (kind === 'phone') return <Smartphone className="w-4 h-4 text-primary" />;
    if (kind === 'diagram') return <GitBranch className="w-4 h-4 text-saffron" />;
    if (kind === 'slide-canvas') return <Layers className="w-4 h-4 text-llm" />;
    return <Monitor className="w-4 h-4 text-primary" />;
  };

  return (
    <div className="min-h-screen bg-canvas text-ink flex flex-col">
      <PrototypeRibbon rightTag="Slide Screenshot Gallery · 23 Views" />

      <header className="bg-white border-b border-border px-8 py-6">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 mb-1.5">
              <span className="px-3 py-1 rounded-full bg-primary text-white font-mono text-xs font-bold">
                GENISYS ’27 · PS 02
              </span>
              <span className="px-3 py-1 rounded-full bg-saffron-soft text-saffron-dark border border-saffron/40 font-mono text-xs font-bold">
                10-Slide Screening Deck Assets
              </span>
            </div>
            <h1 className="font-display font-extrabold text-3xl text-ink tracking-tight">
              Scheme Saathi — Screenshot & Route Gallery
            </h1>
            <p className="text-sm text-ink-muted mt-1">
              Every route renders at exact slide pixel ratios. Append <code className="font-mono bg-canvas px-1.5 py-0.5 rounded">?shot=1</code> for deterministic capture or <code className="font-mono bg-canvas px-1.5 py-0.5 rounded">?annotate=1</code> for numbered callouts.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/demo"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary hover:bg-primary-dark text-white font-display font-bold text-sm shadow-card transition-colors"
            >
              <Play className="w-4 h-4" />
              <span>Open Interactive Prototype</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl w-full mx-auto px-8 py-8 flex-1">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SHOTS_CATALOG.map((shot) => (
            <article
              key={shot.id}
              className="bg-white rounded-2xl border border-border shadow-card p-5 flex flex-col justify-between gap-4 hover:border-primary/50 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-primary-soft text-primary-dark font-mono text-xs font-bold">
                    {kindIcon(shot.kind)}
                    <span>{shot.slide}</span>
                  </span>
                  <span className="font-mono text-xs font-semibold text-ink-muted bg-canvas px-2.5 py-1 rounded-lg border border-border tabular-nums">
                    {shot.width}×{shot.height}
                  </span>
                </div>

                <h2 className="font-display font-bold text-lg text-ink leading-snug">
                  {shot.title}
                </h2>

                <div className="mt-1.5 font-mono text-[11px] text-primary">
                  /shot/{shot.id}
                </div>

                <p className="mt-3 text-sm text-ink-muted leading-relaxed bg-surface-warm border border-border/70 rounded-xl p-3">
                  {shot.caption}
                </p>
              </div>

              <div className="pt-2 border-t border-border/70 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy(shot.id, shot.caption)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-canvas hover:bg-primary-soft text-ink font-semibold text-xs border border-border transition-colors"
                >
                  {copiedId === shot.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-verified" />
                      <span className="text-verified">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy caption</span>
                    </>
                  )}
                </button>

                <div className="flex items-center gap-2">
                  <Link
                    to={`/shot/${shot.id}?annotate=1`}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-saffron-soft text-saffron-dark border border-saffron/40 font-semibold text-xs hover:bg-saffron hover:text-white transition-colors"
                    title="View with numbered slide callouts"
                  >
                    <Tag className="w-3.5 h-3.5" />
                    <span>Annotate</span>
                  </Link>

                  <Link
                    to={`/shot/${shot.id}?shot=1`}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-primary text-white font-semibold text-xs hover:bg-primary-dark transition-colors"
                  >
                    <span>Shot</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
};
