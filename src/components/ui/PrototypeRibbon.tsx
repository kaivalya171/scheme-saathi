import React from 'react';
import { ShieldAlert, EyeOff } from 'lucide-react';

export const PrototypeRibbon: React.FC<{
  operatorMasked?: boolean;
  rightTag?: string;
  compact?: boolean;
}> = ({ operatorMasked = false, rightTag, compact = false }) => {
  return (
    <div className="w-full shrink-0">
      <div
        className={`w-full bg-primary-dark text-white flex items-center justify-between gap-2 ${
          compact ? 'px-3 py-1.5 text-[10px]' : 'px-5 py-1.5 text-[11px]'
        }`}
      >
        <div className="flex items-center gap-2 font-mono font-semibold tracking-wide">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-saffron text-white text-[10px] font-bold tracking-wider shrink-0">
            <ShieldAlert className="w-3 h-3" />
            SIMULATED PROTOTYPE
          </span>
          {!compact && (
            <span className="text-cyan-100 hidden sm:inline">
              No live government API · Scripted synthetic demo data only
            </span>
          )}
        </div>
        {rightTag && (
          <span className="font-mono text-[10px] text-amber-200 font-semibold shrink-0">
            {rightTag}
          </span>
        )}
      </div>

      {operatorMasked && (
        <div className="w-full bg-saffron-soft border-b-2 border-saffron/40 px-5 py-1.5 flex items-center justify-between text-saffron-dark">
          <div className="flex items-center gap-2 text-xs font-bold">
            <EyeOff className="w-4 h-4 text-saffron shrink-0" />
            <span>Operator view: identifiers masked</span>
            <span className="font-normal text-amber-900/80 hidden md:inline">
              · Aadhaar, bank & phone numbers are redacted for CSC / e-Mitra counters
            </span>
          </div>
          <span className="font-mono text-[11px] font-semibold text-saffron-dark">
            CSC / e-Mitra Counter · Simulated
          </span>
        </div>
      )}
    </div>
  );
};
