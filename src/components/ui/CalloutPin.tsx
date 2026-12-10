import React from 'react';
import { useScenario } from '../../state/scenarioStore';
import { CalloutItem } from '../../fixtures/types';

export const CalloutPin: React.FC<{
  num: number;
  className?: string;
}> = ({ num, className = '' }) => {
  const { isAnnotateMode } = useScenario();
  if (!isAnnotateMode) return null;

  return (
    <span
      className={`inline-flex items-center justify-center w-6 h-6 rounded-full bg-saffron text-white font-mono text-xs font-extrabold shadow-elevated ring-2 ring-white z-30 ${className}`}
      aria-label={`Callout ${num}`}
    >
      {num}
    </span>
  );
};

export const AnnotationLegend: React.FC<{
  items: CalloutItem[];
}> = ({ items }) => {
  const { isAnnotateMode } = useScenario();
  if (!isAnnotateMode || items.length === 0) return null;

  return (
    <div className="fixed bottom-4 left-4 z-50 max-w-md bg-white/95 backdrop-blur border-2 border-saffron rounded-2xl p-3.5 shadow-phone text-ink">
      <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-saffron-dark mb-2">
        Slide Callout Legend (?annotate=1)
      </div>
      <div className="space-y-1.5">
        {items.map((item) => (
          <div key={item.num} className="flex items-start gap-2 text-xs">
            <span className="w-5 h-5 rounded-full bg-saffron text-white font-mono text-[10px] font-bold flex items-center justify-center shrink-0">
              {item.num}
            </span>
            <div>
              <span className="font-bold">{item.title}:</span>{' '}
              <span className="text-ink-muted">{item.caption}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
