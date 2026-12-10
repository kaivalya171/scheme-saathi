import React from 'react';
import {
  CheckCircle2,
  MinusCircle,
  HelpCircle,
  GitCompareArrows,
  Sparkles,
  Cog,
  UserCheck,
  ShieldCheck,
  FileText,
  FlaskConical,
} from 'lucide-react';
import { ActorType, OutcomeStatus, ProvenanceInfo } from '../../fixtures/types';

export const OutcomeBadge: React.FC<{
  outcome: OutcomeStatus;
  compact?: boolean;
}> = ({ outcome, compact = false }) => {
  const config: Record<
    OutcomeStatus,
    { label: string; icon: React.ReactNode; classes: string }
  > = {
    ELIGIBLE: {
      label: 'ELIGIBLE',
      icon: <CheckCircle2 className="w-4 h-4 shrink-0" />,
      classes:
        'bg-verified text-white border border-verified shadow-sm',
    },
    NOT_CURRENTLY_MATCHED: {
      label: 'NOT_CURRENTLY_MATCHED',
      icon: <MinusCircle className="w-4 h-4 shrink-0" />,
      classes:
        'bg-slate-700 text-white border border-slate-800 shadow-sm',
    },
    NEEDS_INFO: {
      label: 'NEEDS_INFO',
      icon: <HelpCircle className="w-4 h-4 shrink-0" />,
      classes:
        'bg-saffron text-white border border-saffron-dark shadow-sm',
    },
    SOURCE_CONFLICT: {
      label: 'SOURCE_CONFLICT',
      icon: <GitCompareArrows className="w-4 h-4 shrink-0" />,
      classes:
        'bg-conflict text-white border border-red-900/30 shadow-sm',
    },
  };

  const item = config[outcome];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-mono font-semibold tracking-tight ${
        compact ? 'px-2.5 py-0.5 text-[10px]' : 'px-3 py-1 text-[11px]'
      } ${item.classes}`}
    >
      {item.icon}
      <span>{item.label}</span>
    </span>
  );
};

export const ActorChip: React.FC<{
  type: ActorType;
  label?: string;
}> = ({ type, label }) => {
  if (type === 'LLM') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-llm-soft text-llm border border-indigo-300">
        <Sparkles className="w-3.5 h-3.5 shrink-0" />
        <span>{label ?? 'LLM Step'}</span>
      </span>
    );
  }
  if (type === 'RULE') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-rule-soft text-rule border border-cyan-700/30">
        <Cog className="w-3.5 h-3.5 shrink-0" />
        <span>{label ?? 'Deterministic Rule'}</span>
      </span>
    );
  }
  if (type === 'HUMAN') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-saffron-soft text-saffron-dark border border-amber-400">
        <UserCheck className="w-3.5 h-3.5 shrink-0" />
        <span>{label ?? 'Human Checkpoint'}</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-700 border border-slate-300">
      <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
      <span>{label ?? 'System Step'}</span>
    </span>
  );
};

export const ProvenanceChip: React.FC<{
  provenance: ProvenanceInfo;
  dark?: boolean;
}> = ({ provenance }) => (
  <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-primary-soft text-primary-dark font-medium border border-primary/20">
      <FileText className="w-3 h-3 shrink-0" />
      <span>
        Source: {provenance.sourceLabel} · Effective {provenance.effectiveDate}
      </span>
    </span>
    <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-surface-warm text-ink font-mono font-semibold border border-border">
      Clause {provenance.clauseId}
    </span>
  </div>
);

export const SyntheticChip: React.FC<{ label?: string }> = ({
  label = 'DEMO DATA · Synthetic',
}) => (
  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 border border-amber-300 text-[10px] font-mono font-semibold uppercase tracking-wide">
    <FlaskConical className="w-3 h-3 shrink-0" />
    <span>{label}</span>
  </span>
);
