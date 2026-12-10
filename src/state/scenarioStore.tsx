import React, { createContext, useContext, useEffect, useState } from 'react';
import { AUDIT_CHAIN_ENTRIES } from '../fixtures/operatorAndAudit';
import { ActorType, AuditLogEntry, Language, ScenarioToggles } from '../fixtures/types';

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

function pseudoShaShort(input: string): string {
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < input.length; i++) {
    const ch = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 0x01000193);
    h2 = Math.imul(h2 ^ ch, 0x85ebca6b);
  }
  const a = (h1 >>> 0).toString(16).padStart(8, '0').slice(0, 4);
  const b = (h2 >>> 0).toString(16).padStart(8, '0').slice(0, 4);
  return `0x${a}...${b}`;
}

interface ScenarioContextValue {
  toggles: ScenarioToggles;
  setToggle: (key: keyof ScenarioToggles, val: boolean) => void;
  flipToggle: (key: keyof ScenarioToggles) => void;
  resetAll: () => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  isShotMode: boolean;
  isAnnotateMode: boolean;
  readbackConfirmed: boolean;
  setReadbackConfirmed: (v: boolean) => void;
  consentGranted: boolean;
  setConsentGranted: (v: boolean) => void;
  operatorStatus: 'Submitted' | 'In process' | 'Ready';
  setOperatorStatus: (s: 'Submitted' | 'In process' | 'Ready') => void;
  declaredIncome: number;
  setDeclaredIncome: (val: number) => void;
  voiceEnabled: boolean;
  setVoiceEnabled: (v: boolean) => void;
  speakText: (text: string, lang?: Language) => void;
  liveAuditEntries: AuditLogEntry[];
  appendAuditEvent: (actor: string, actorType: ActorType, action: string) => void;
}

const DEFAULT_TOGGLES: ScenarioToggles = {
  circularFlipped: false,
  portal503: true,
  certExpired: true,
  bigPdf: true,
  digilockerFail: false,
  tamperedAudit: false,
  undocumentedConflict: false,
};

const ScenarioContext = createContext<ScenarioContextValue | null>(null);

export const ScenarioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toggles, setToggles] = useState<ScenarioToggles>(DEFAULT_TOGGLES);
  const [language, setLanguage] = useState<Language>('hinglish');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [readbackConfirmed, setReadbackConfirmed] = useState(false);
  const [consentGranted, setConsentGranted] = useState(false);
  const [operatorStatus, setOperatorStatus] = useState<'Submitted' | 'In process' | 'Ready'>(
    'In process'
  );
  const [declaredIncome, setDeclaredIncomeState] = useState<number>(120000);
  const [voiceEnabled, setVoiceEnabled] = useState<boolean>(true);
  const [liveAuditEntries, setLiveAuditEntries] =
    useState<AuditLogEntry[]>(AUDIT_CHAIN_ENTRIES);

  const searchParams =
    typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const isShotMode = searchParams?.get('shot') === '1';
  const isAnnotateMode = searchParams?.get('annotate') === '1';

  useEffect(() => {
    const html = document.documentElement;
    if (isShotMode) {
      html.classList.add('shot-mode');
    } else {
      html.classList.remove('shot-mode');
    }
  }, [isShotMode]);

  useEffect(() => {
    if (isShotMode) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      if (e.key === 'd' || e.key === 'D') {
        setDrawerOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isShotMode]);

  const appendAuditEvent = (actor: string, actorType: ActorType, action: string) => {
    setLiveAuditEntries((prev) => {
      const last = prev[prev.length - 1];
      const nextSeq = last ? last.seq + 1 : 1;
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      const ss = String(now.getSeconds()).padStart(2, '0');
      const prevHash = last ? last.payloadHash : '0x0000...0000';
      const payloadHash = pseudoShaShort(`${nextSeq}|${actor}|${action}|${prevHash}`);
      return [
        ...prev,
        {
          seq: nextSeq,
          time: `${hh}:${mm}:${ss}`,
          actor,
          actorType,
          action,
          payloadHash,
          prevHash,
        },
      ];
    });
  };

  const speakText = (text: string, lang: Language = language) => {
    if (isShotMode || !voiceEnabled || typeof window === 'undefined') return;
    if (!('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = lang === 'hi' ? 'hi-IN' : 'en-IN';
      utter.rate = 0.95;
      window.speechSynthesis.speak(utter);
    } catch {
      // ignore synthesis errors in restricted environments
    }
  };

  const setToggle = (key: keyof ScenarioToggles, val: boolean) => {
    setToggles((prev) => ({ ...prev, [key]: val }));
    appendAuditEvent('Scenario Controller', 'SYSTEM', `TOGGLE_${String(key).toUpperCase()} (${val ? 'ON' : 'OFF'})`);
  };

  const flipToggle = (key: keyof ScenarioToggles) => {
    setToggles((prev) => {
      const nextVal = !prev[key];
      appendAuditEvent(
        key === 'circularFlipped' ? 'Authority Resolver' : 'Scenario Controller',
        key === 'circularFlipped' ? 'RULE' : 'SYSTEM',
        `FLIP_${String(key).toUpperCase()} (${nextVal ? 'ON' : 'OFF'})`
      );
      return { ...prev, [key]: nextVal };
    });
  };

  const setDeclaredIncome = (val: number) => {
    setDeclaredIncomeState(val);
    appendAuditEvent(
      'Intake Agent',
      'LLM',
      `INCOME_SLOT_UPDATED (${formatINR(val)} synthetic)`
    );
  };

  const handleSetReadback = (v: boolean) => {
    setReadbackConfirmed(v);
    if (v) {
      appendAuditEvent(
        'Citizen (Ramesh K.)',
        'HUMAN',
        `READBACK_CONFIRMED (${formatINR(declaredIncome)} synthetic)`
      );
    }
  };

  const handleSetConsent = (v: boolean) => {
    setConsentGranted(v);
    if (v) {
      appendAuditEvent(
        'Citizen (Ramesh K.)',
        'HUMAN',
        'CONSENT_TOKEN_SIGNED (CNS-9914-OK)'
      );
    }
  };

  const handleSetOperatorStatus = (s: 'Submitted' | 'In process' | 'Ready') => {
    setOperatorStatus(s);
    appendAuditEvent('CSC Operator', 'HUMAN', `COUNTER_STATUS_SET (${s})`);
  };

  const resetAll = () => {
    setToggles(DEFAULT_TOGGLES);
    setReadbackConfirmed(false);
    setConsentGranted(false);
    setOperatorStatus('In process');
    setDeclaredIncomeState(120000);
    setLiveAuditEntries(AUDIT_CHAIN_ENTRIES);
  };

  return (
    <ScenarioContext.Provider
      value={{
        toggles,
        setToggle,
        flipToggle,
        resetAll,
        language,
        setLanguage,
        drawerOpen,
        setDrawerOpen,
        isShotMode,
        isAnnotateMode,
        readbackConfirmed,
        setReadbackConfirmed: handleSetReadback,
        consentGranted,
        setConsentGranted: handleSetConsent,
        operatorStatus,
        setOperatorStatus: handleSetOperatorStatus,
        declaredIncome,
        setDeclaredIncome,
        voiceEnabled,
        setVoiceEnabled,
        speakText,
        liveAuditEntries,
        appendAuditEvent,
      }}
    >
      {children}
    </ScenarioContext.Provider>
  );
};

export function useScenario() {
  const ctx = useContext(ScenarioContext);
  if (!ctx) throw new Error('useScenario must be used within ScenarioProvider');
  return ctx;
}
