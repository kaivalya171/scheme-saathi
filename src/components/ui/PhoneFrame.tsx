import React from 'react';
import { Wifi, BatteryFull, Signal } from 'lucide-react';

export const PhoneViewport: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  return (
    <div
      className={`w-[390px] h-[844px] bg-canvas text-ink flex flex-col overflow-hidden relative ${className}`}
    >
      {/* Subtle Android/Mobile status bar */}
      <div className="h-7 bg-primary-dark text-white px-4 flex items-center justify-between text-[11px] font-mono shrink-0">
        <span className="font-semibold">10:14</span>
        <div className="flex items-center gap-1.5">
          <Signal className="w-3.5 h-3.5" />
          <Wifi className="w-3.5 h-3.5" />
          <BatteryFull className="w-4 h-4" />
        </div>
      </div>
      <div className="flex-1 flex flex-col overflow-hidden">{children}</div>
    </div>
  );
};

export const PhoneBezelCanvas: React.FC<{
  slideTag: string;
  title: string;
  subtitle: string;
  highlights: string[];
  children: React.ReactNode;
}> = ({ slideTag, title, subtitle, highlights, children }) => {
  return (
    <div className="w-[1920px] h-[1080px] bg-canvas relative overflow-hidden flex items-center justify-between px-24 py-16">
      {/* Rich decorative background geometry */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 82% 20%, rgba(13, 82, 101, 0.14), transparent 48%), radial-gradient(circle at 15% 88%, rgba(217, 107, 8, 0.14), transparent 46%)',
        }}
      />
      {/* Left Narrative Column */}
      <div className="relative z-10 max-w-[820px] flex flex-col gap-8">
        <div className="flex items-center gap-3">
          <span className="px-4 py-1.5 rounded-full bg-primary text-white font-mono text-sm font-bold tracking-wider">
            {slideTag}
          </span>
          <span className="px-4 py-1.5 rounded-full bg-saffron-soft text-saffron-dark border border-saffron/40 font-mono text-sm font-bold">
            SIMULATED PROTOTYPE
          </span>
        </div>

        <h1 className="font-display font-extrabold text-[56px] leading-[1.08] text-ink tracking-tight">
          {title}
        </h1>

        <p className="text-[24px] leading-relaxed text-ink-muted font-medium">
          {subtitle}
        </p>

        <div className="flex flex-col gap-4 mt-2">
          {highlights.map((item, idx) => (
            <div
              key={idx}
              className="flex items-start gap-4 bg-white/95 border border-border rounded-2xl px-6 py-4 shadow-card"
            >
              <span className="w-8 h-8 rounded-full bg-primary text-white font-mono font-bold text-sm flex items-center justify-center shrink-0 mt-0.5">
                {idx + 1}
              </span>
              <span className="text-[19px] font-semibold text-ink leading-snug">
                {item}
              </span>
            </div>
          ))}
        </div>

        <div className="pt-4 flex items-center gap-4 text-sm font-mono text-ink-muted">
          <span className="font-bold text-primary">Scheme Saathi</span>
          <span>·</span>
          <span>GENISYS ’27 | MNIT Jaipur | PS 02</span>
          <span>·</span>
          <span>All data synthetic (DEMO)</span>
        </div>
      </div>

      {/* Right Realistic Device Bezel */}
      <div className="relative z-10 shrink-0">
        <div className="p-4 rounded-[52px] bg-[#14232C] shadow-phone border-[3px] border-[#2C4654]">
          <div className="rounded-[38px] overflow-hidden bg-canvas border border-black/20">
            <PhoneViewport>{children}</PhoneViewport>
          </div>
        </div>
      </div>
    </div>
  );
};
