import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  GitCompareArrows,
  HelpCircle,
  Mic,
  MinusCircle,
  RotateCcw,
  Search,
  Send,
  Sparkles,
  Volume2,
} from 'lucide-react';
import {
  CitizenCategory,
  CitizenOccupation,
  EvaluatedSchemeResult,
  Language,
  OutcomeStatus,
  formatINR,
  parseCitizenUtterance,
} from '../../engine/eligibilityEngine';
import { SubmittedApplication, useWebsite } from '../../state/websiteStore';
import { ProvenanceChip } from '../ui/Badges';
import { ApplyConsentModal } from './ApplyConsentModal';

export interface SchemeFinderPageProps {
  onGoToApplications?: () => void;
  onGoToDocuments?: () => void;
  onGoToCirculars?: () => void;
}

type OutcomeFilter = 'ALL' | OutcomeStatus;

const SEARCH_COPY: Record<
  Language,
  {
    heading: string;
    micCta: string;
    micListening: string;
    placeholder: string;
    extractBtn: string;
    listenSummary: string;
  }
> = {
  hinglish: {
    heading: 'Sarkari Yojana Khoj',
    micCta: 'Speak Now',
    micListening: 'Sun rahe hain... Boliye',
    placeholder:
      'Apni jankari likhein ya bolein (jaise: district, kaam, saalana aay, parivar)...',
    extractBtn: 'Check Schemes',
    listenSummary: 'Listen to Summary',
  },
  hi: {
    heading: 'सरकारी योजना खोजें',
    micCta: 'Speak Now (बोलें)',
    micListening: 'सुन रहे हैं... बोलिए',
    placeholder:
      'अपनी जानकारी लिखें या बोलें (जैसे: जिला, व्यवसाय, वार्षिक आय, परिवार)...',
    extractBtn: 'योजनाएं जाँचें',
    listenSummary: 'Listen to Summary',
  },
  en: {
    heading: 'Scheme Eligibility Search',
    micCta: 'Speak Now',
    micListening: 'Listening... Speak now',
    placeholder:
      'Describe your household details in Hindi, Hinglish, or English...',
    extractBtn: 'Check Schemes',
    listenSummary: 'Listen to Summary',
  },
};

const RAJASTHAN_DISTRICTS = [
  'Jaipur (Rural)',
  'Jaipur (Sanganer)',
  'Jaipur (Chomu)',
  'Jaipur (Bassi)',
  'Jodhpur',
  'Udaipur',
  'Kota',
  'Ajmer',
  'Bikaner',
  'Alwar',
  'Sikar',
  'Nagaur',
  'Dausa',
  'Tonk',
];

export const SchemeFinderPage: React.FC<SchemeFinderPageProps> = ({
  onGoToApplications,
  onGoToCirculars,
}) => {
  const {
    language,
    voiceEnabled,
    speakText,
    profile,
    updateProfile,
    applyUtterance,
    useStaleBrochure,
    setUseStaleBrochure,
    evaluatedSchemes,
    resetWebsiteData,
  } = useWebsite();

  const copy = SEARCH_COPY[language];
  const [queryText, setQueryText] = useState<string>('');
  const [listening, setListening] = useState<boolean>(false);
  const [voiceNote, setVoiceNote] = useState<string>('');
  const [filter, setFilter] = useState<OutcomeFilter>('ALL');
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});
  const [inlineInputs, setInlineInputs] = useState<Record<string, string>>({});
  const [inlineOpen, setInlineOpen] = useState<Record<string, boolean>>({});
  const [mobileProfileOpen, setMobileProfileOpen] = useState<boolean>(false);
  const [applyTarget, setApplyTarget] = useState<EvaluatedSchemeResult | null>(null);
  const [recentAppBanner, setRecentAppBanner] = useState<SubmittedApplication | null>(null);

  const debounceTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (debounceTimerRef.current !== null) {
        window.clearTimeout(debounceTimerRef.current);
      }
    };
  }, []);

  const liveParsePreview = useMemo(
    () => parseCitizenUtterance(queryText),
    [queryText]
  );

  const counts = useMemo(() => {
    const summary = {
      ALL: evaluatedSchemes.length,
      ELIGIBLE: 0,
      NEEDS_INFO: 0,
      NOT_CURRENTLY_MATCHED: 0,
      SOURCE_CONFLICT: 0,
    };
    for (const s of evaluatedSchemes) {
      summary[s.outcome] += 1;
    }
    return summary;
  }, [evaluatedSchemes]);

  const filteredSchemes = useMemo(() => {
    if (filter === 'ALL') return evaluatedSchemes;
    return evaluatedSchemes.filter((s) => s.outcome === filter);
  }, [evaluatedSchemes, filter]);

  const handleQueryChange = (value: string) => {
    setQueryText(value);
    setVoiceNote('');
    if (debounceTimerRef.current !== null) {
      window.clearTimeout(debounceTimerRef.current);
    }
    debounceTimerRef.current = window.setTimeout(() => {
      if (value.trim().length > 0) {
        applyUtterance(value);
      }
    }, 180);
  };

  const handleExtractSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (debounceTimerRef.current !== null) {
      window.clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
    if (!queryText.trim()) return;
    const res = applyUtterance(queryText);
    if (res.requiresIncomeReadback && res.updates.annualIncome) {
      setVoiceNote(
        `Income readback check: ${formatINR(res.updates.annualIncome)} / year captured. Confirm in profile if accurate.`
      );
    }
  };

  const handleSpeakNow = () => {
    if (listening) return;
    setListening(true);
    setVoiceNote('');

    type SpeechRecognitionCtor = new () => {
      lang: string;
      interimResults: boolean;
      maxAlternatives: number;
      onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
      onerror: (() => void) | null;
      onend: (() => void) | null;
      start: () => void;
    };

    const win = window as unknown as {
      SpeechRecognition?: SpeechRecognitionCtor;
      webkitSpeechRecognition?: SpeechRecognitionCtor;
    };
    const Recognition = win.SpeechRecognition || win.webkitSpeechRecognition;

    const applyCapturedVoice = (transcript: string) => {
      setListening(false);
      if (!transcript) {
        setVoiceNote('No speech detected. Please speak again or type your details below.');
        return;
      }
      setQueryText(transcript);
      const parsed = applyUtterance(transcript);
      setVoiceNote(
        parsed.detectedSignals.length > 0
          ? `Captured: ${parsed.detectedSignals.join(', ')}`
          : `Heard: "${transcript}"`
      );
      if (parsed.requiresIncomeReadback && parsed.updates.annualIncome) {
        speakText(
          language === 'hi'
            ? `आपकी वार्षिक आय ${parsed.updates.annualIncome} रुपये दर्ज की गई है।`
            : `Captured annual income ${parsed.updates.annualIncome} rupees. Please verify on screen.`
        );
      }
    };

    if (Recognition) {
      try {
        const rec = new Recognition();
        rec.lang = language === 'hi' ? 'hi-IN' : 'en-IN';
        rec.interimResults = false;
        rec.maxAlternatives = 1;
        let finished = false;
        const fallbackTimer = window.setTimeout(() => {
          if (!finished) {
            finished = true;
            setListening(false);
            setVoiceNote('Microphone timed out. Type your details in the search bar.');
          }
        }, 5000);

        rec.onresult = (event) => {
          if (finished) return;
          finished = true;
          window.clearTimeout(fallbackTimer);
          const transcript = event.results?.[0]?.[0]?.transcript?.trim() ?? '';
          applyCapturedVoice(transcript);
        };

        rec.onerror = () => {
          if (finished) return;
          finished = true;
          window.clearTimeout(fallbackTimer);
          setListening(false);
          setVoiceNote('Microphone unavailable or permission denied. Please type your details.');
        };

        rec.start();
        return;
      } catch {
        // fall through
      }
    }

    setListening(false);
    setVoiceNote('Browser voice input is unavailable here. Please type your details in the search bar.');
  };

  const handleListenSummary = () => {
    const eligibleNames = evaluatedSchemes
      .filter((s) => s.outcome === 'ELIGIBLE')
      .map((s) => s.name.replace(' (DEMO)', ''))
      .slice(0, 3)
      .join(', ');

    const text =
      language === 'hi'
        ? `${profile.name} के लिए ${counts.ELIGIBLE} योजनाएं पात्र प्रतीत होती हैं: ${eligibleNames || 'कोई नहीं'}। ${counts.NEEDS_INFO} योजनाओं में अतिरिक्त जानकारी चाहिए और ${counts.SOURCE_CONFLICT} स्रोत विवाद पर समीक्षा के लिए रोकी गई है।`
        : `${profile.name} appears to meet criteria for ${counts.ELIGIBLE} schemes${eligibleNames ? `: ${eligibleNames}` : ''}. ${counts.NEEDS_INFO} schemes need more information, and ${counts.SOURCE_CONFLICT} scheme is held for human review.`;

    if (!voiceEnabled) {
      setVoiceNote(`Audio readout preview (Voice Audio toggle is muted in top bar): ${text}`);
      return;
    }
    speakText(text, language);
    setVoiceNote(`Playing audio summary for ${profile.name} (${counts.ELIGIBLE} eligible schemes).`);
  };

  const handleInlineSupplySubmit = (scheme: EvaluatedSchemeResult) => {
    const raw = (inlineInputs[scheme.id] ?? '').trim();
    if (!raw || !scheme.missingFieldKey) return;
    const num = Number(raw);
    if (Number.isNaN(num) || num < 0) return;

    if (scheme.missingFieldKey === 'landHectares') {
      updateProfile({ landHectares: num }, 'Inline Scheme Card');
    } else if (scheme.missingFieldKey === 'annualIncome') {
      updateProfile({ annualIncome: Math.round(num) }, 'Inline Scheme Card');
    } else if (scheme.missingFieldKey === 'age') {
      updateProfile({ age: Math.round(num) }, 'Inline Scheme Card');
    }
    setInlineInputs((prev) => ({ ...prev, [scheme.id]: '' }));
  };

  const toggleExpand = (id: string) => {
    setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-5 sm:space-y-6 min-w-0">
      {/* Recent Submission Confirmation Banner */}
      {recentAppBanner && (
        <div className="rounded-card bg-verified-soft border border-verified/40 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm">
          <div className="flex items-start sm:items-center gap-2.5 text-sm text-ink min-w-0">
            <CheckCircle2 className="w-5 h-5 text-verified shrink-0 mt-0.5 sm:mt-0" />
            <span className="break-words">
              Application submitted for <strong>{recentAppBanner.schemeName}</strong>. Reference:{' '}
              <span className="font-mono font-bold text-verified">
                {recentAppBanner.referenceId}
              </span>
            </span>
          </div>
          {onGoToApplications && (
            <button
              type="button"
              onClick={onGoToApplications}
              className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-verified text-white text-xs sm:text-sm font-bold hover:bg-[#0d5832] transition-colors shrink-0"
            >
              <span>Check Status in My Applications</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      )}

      {/* 1. Clean White Search & Voice Intake Bar */}
      <section className="rounded-card bg-white border border-border p-4 sm:p-5 shadow-card space-y-3.5 min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="font-display font-bold text-xl sm:text-2xl text-ink tracking-tight">
            {copy.heading}
          </h1>

          <button
            type="button"
            onClick={handleListenSummary}
            className="min-h-[40px] inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-surface-warm hover:bg-primary-soft/60 border border-border text-primary-dark text-xs sm:text-sm font-semibold transition-colors"
          >
            <Volume2 className="w-4 h-4 text-saffron shrink-0" />
            <span>{copy.listenSummary}</span>
          </button>
        </div>

        {/* Mobile Stacked / Desktop Inline Voice + Search Bar */}
        <form onSubmit={handleExtractSubmit} className="space-y-2.5">
          <div className="flex flex-col sm:flex-row sm:flex-wrap lg:flex-nowrap items-stretch gap-2 p-1.5 rounded-xl border border-border bg-surface-warm/60 text-ink">
            <button
              type="button"
              onClick={handleSpeakNow}
              className={`w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg font-display font-bold text-sm transition-all shrink-0 ${
                listening
                  ? 'bg-conflict text-white animate-pulse'
                  : 'bg-saffron hover:bg-saffron-dark text-white shadow-sm'
              }`}
            >
              <Mic className="w-4 h-4 shrink-0" />
              <span>{listening ? copy.micListening : copy.micCta}</span>
            </button>

            <div className="relative flex-1 min-w-0">
              <Search className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                aria-label="Describe your situation in Hindi, Hinglish, or English"
                value={queryText}
                onChange={(e) => handleQueryChange(e.target.value)}
                placeholder={copy.placeholder}
                className="w-full min-h-[48px] pl-9 pr-3.5 py-2.5 rounded-lg bg-white text-base sm:text-sm text-ink placeholder:text-ink-muted/75 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-primary hover:bg-primary-dark text-white font-display font-bold text-sm transition-colors shrink-0"
            >
              <Send className="w-4 h-4 shrink-0" />
              <span>{copy.extractBtn}</span>
            </button>
          </div>

          {liveParsePreview.detectedSignals.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
              <span className="inline-flex items-center gap-1 font-semibold text-primary-dark">
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                <span>Detected:</span>
              </span>
              {liveParsePreview.detectedSignals.map((sig) => (
                <span
                  key={sig}
                  className="px-2.5 py-0.5 rounded-md bg-primary-soft text-primary-dark font-medium"
                >
                  {sig}
                </span>
              ))}
            </div>
          )}

          {voiceNote && (
            <div className="rounded-xl bg-surface-warm border border-border px-3.5 py-2 text-xs text-ink font-medium break-words">
              {voiceNote}
            </div>
          )}
        </form>
      </section>

      {/* 2. Clean Editable Citizen Profile Strip (Compact 1-row bar on mobile, expanded grid on sm+) */}
      <section className="rounded-card bg-white border border-border p-3.5 sm:p-5 shadow-card space-y-3 sm:space-y-4 min-w-0">
        {/* Mobile 1-line summary bar */}
        <div className="flex sm:hidden items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold text-ink-muted">Active Household</p>
            <p className="font-display font-bold text-sm text-ink truncate">
              {profile.name || 'Citizen'} · {profile.district || 'Rajasthan'} ·{' '}
              {profile.annualIncome !== null ? formatINR(profile.annualIncome) : 'Income pending'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setMobileProfileOpen((prev) => !prev)}
            className="min-h-[38px] px-3 py-1.5 rounded-lg border border-border bg-surface-warm text-xs font-bold text-primary shrink-0"
          >
            {mobileProfileOpen ? 'Done' : 'Edit'}
          </button>
        </div>

        <div className={`${mobileProfileOpen ? 'block space-y-3 pt-2 border-t border-border/70' : 'hidden'} sm:block sm:space-y-4`}>
        <div className="hidden sm:flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-border/70">
          <div className="min-w-0">
            <h2 className="font-display font-bold text-base sm:text-lg text-ink break-words">
              Household Details{profile.name ? `: ${profile.name}` : ''}
            </h2>
            <p className="text-xs text-ink-muted mt-0.5">
              Enter your details below to check matching welfare schemes.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                resetWebsiteData();
                setQueryText('');
                setVoiceNote('');
              }}
              className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border border-border bg-canvas text-ink-muted hover:text-ink"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Default</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-6 gap-2.5 sm:gap-3">
          <label className="block min-w-0">
            <span className="text-xs font-semibold text-ink-muted block mb-1">District</span>
            <input
              type="text"
              list="rajasthan-districts"
              placeholder="e.g. Jaipur (Rural)"
              value={profile.district}
              onChange={(e) => updateProfile({ district: e.target.value })}
              className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-border bg-surface-warm/50 text-base sm:text-sm font-medium text-ink focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white"
            />
            <datalist id="rajasthan-districts">
              {RAJASTHAN_DISTRICTS.map((d) => (
                <option key={d} value={d} />
              ))}
            </datalist>
          </label>

          <label className="block min-w-0">
            <span className="text-xs font-semibold text-ink-muted block mb-1">Occupation</span>
            <select
              value={profile.occupation}
              onChange={(e) =>
                updateProfile({ occupation: e.target.value as CitizenOccupation })
              }
              className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-border bg-surface-warm/50 text-base sm:text-sm font-medium text-ink focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white"
            >
              <option value="farmer">Farmer / Kisan</option>
              <option value="artisan">Artisan / Karigar</option>
              <option value="worker">Worker / Shramik</option>
              <option value="student">Student</option>
              <option value="senior">Senior / Pensioner</option>
            </select>
          </label>

          <label className="block min-w-0">
            <span className="text-xs font-semibold text-ink-muted block mb-1">
              Annual Income (₹)
            </span>
            <input
              id="profile-income"
              type="number"
              min={0}
              step={1000}
              placeholder="e.g. 85000"
              value={profile.annualIncome ?? ''}
              onChange={(e) => {
                const v = e.target.value.trim();
                updateProfile({ annualIncome: v === '' ? null : Math.max(0, Number(v)) });
              }}
              className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-border bg-surface-warm/50 text-base sm:text-sm font-semibold tabular-nums text-ink focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white"
            />
          </label>

          <label className="block min-w-0">
            <span className="text-xs font-semibold text-ink-muted block mb-1">
              Land (Hectares)
            </span>
            <input
              id="profile-land"
              type="number"
              min={0}
              step={0.1}
              placeholder="e.g. 1.4"
              value={profile.landHectares ?? ''}
              onChange={(e) => {
                const v = e.target.value.trim();
                updateProfile({ landHectares: v === '' ? null : Math.max(0, Number(v)) });
              }}
              className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-border bg-surface-warm/50 text-base sm:text-sm font-semibold tabular-nums text-ink focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white"
            />
          </label>

          <label className="block min-w-0">
            <span className="text-xs font-semibold text-ink-muted block mb-1">Age (Years)</span>
            <input
              id="profile-age"
              type="number"
              min={1}
              max={110}
              placeholder="e.g. 44"
              value={profile.age ?? ''}
              onChange={(e) => {
                const v = e.target.value.trim();
                updateProfile({ age: v === '' ? null : Math.max(1, Number(v)) });
              }}
              className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-border bg-surface-warm/50 text-base sm:text-sm font-semibold tabular-nums text-ink focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white"
            />
          </label>

          <label className="block min-w-0">
            <span className="text-xs font-semibold text-ink-muted block mb-1">Category</span>
            <select
              value={profile.category}
              onChange={(e) =>
                updateProfile({ category: e.target.value as CitizenCategory })
              }
              className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-border bg-surface-warm/50 text-base sm:text-sm font-medium text-ink focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white"
            >
              <option value="General">General</option>
              <option value="OBC">OBC</option>
              <option value="SC/ST">SC/ST</option>
            </select>
          </label>
        </div>

        {/* Household Checkboxes & Optional Applicant Name */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-3 pt-3 border-t border-border/70">
          <div className="flex flex-wrap items-center gap-4 sm:gap-5">
            <label className="min-h-[44px] inline-flex items-center gap-2.5 text-sm font-medium text-ink cursor-pointer">
              <input
                type="checkbox"
                checked={profile.hasDaughterInCollege}
                onChange={(e) =>
                  updateProfile({ hasDaughterInCollege: e.target.checked })
                }
                className="h-5 w-5 rounded border-border text-primary focus:ring-primary shrink-0"
              />
              <span>Dependent Daughter in College</span>
            </label>

            <label className="min-h-[44px] inline-flex items-center gap-2.5 text-sm font-medium text-ink cursor-pointer">
              <input
                type="checkbox"
                checked={profile.isWidowOrSenior}
                onChange={(e) => updateProfile({ isWidowOrSenior: e.target.checked })}
                className="h-5 w-5 rounded border-border text-primary focus:ring-primary shrink-0"
              />
              <span>Widow / Senior Citizen</span>
            </label>
          </div>

          <label className="flex items-center gap-2 text-xs">
            <span className="text-ink-muted font-semibold shrink-0">Applicant Name:</span>
            <input
              type="text"
              placeholder="Optional"
              value={profile.name}
              onChange={(e) => updateProfile({ name: e.target.value })}
              className="min-h-[40px] w-44 px-3 py-1.5 rounded-lg border border-border bg-surface-warm/50 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white"
            />
          </label>
        </div>
        </div>
      </section>

      {/* Stale Brochure Warning Banner */}
      {useStaleBrochure && (
        <div className="border-l-4 border-conflict bg-conflict-soft px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-r-card">
          <div className="flex items-start gap-2.5 text-xs sm:text-sm text-conflict min-w-0">
            <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
            <div>
              <strong>Stale Brochure Mode Active:</strong> Checking against superseded Rank-3 Citizen Brochure (₹1,50,000 cap) instead of Rank-2 Circular No. 41/2025 (₹1,00,000 cap).
            </div>
          </div>
          <button
            type="button"
            onClick={() => setUseStaleBrochure(false)}
            className="w-full sm:w-auto min-h-[44px] px-4 py-2 rounded-xl bg-conflict text-white text-xs font-bold hover:opacity-90 shrink-0"
          >
            Restore Official Circular
          </button>
        </div>
      )}

      {/* 3. Filterable Scheme Results */}
      <section className="space-y-4 min-w-0">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="font-display font-bold text-lg sm:text-xl text-ink">
            Scheme Results ({evaluatedSchemes.length})
          </h2>

          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter schemes by outcome"
          >
            {(
              [
                { key: 'ALL', label: 'All', count: counts.ALL },
                { key: 'ELIGIBLE', label: 'Appears Eligible', count: counts.ELIGIBLE },
                { key: 'NEEDS_INFO', label: 'Needs Info', count: counts.NEEDS_INFO },
                {
                  key: 'NOT_CURRENTLY_MATCHED',
                  label: 'Not Matched',
                  count: counts.NOT_CURRENTLY_MATCHED,
                },
                {
                  key: 'SOURCE_CONFLICT',
                  label: 'Source Conflict',
                  count: counts.SOURCE_CONFLICT,
                },
              ] as Array<{ key: OutcomeFilter; label: string; count: number }>
            ).map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.key)}
                  className={`min-h-[44px] inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors ${
                    active
                      ? 'bg-primary text-white border-primary shadow-sm'
                      : 'bg-white text-ink border-border hover:bg-surface-warm'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`font-mono text-xs ${
                      active ? 'text-cyan-100' : 'text-ink-muted'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4 items-stretch">
          {filteredSchemes.map((scheme) => {
            const isExpanded = Boolean(expandedCards[scheme.id]);
            const isInlineOpen = Boolean(inlineOpen[scheme.id]);
            const borderAccent =
              scheme.outcome === 'ELIGIBLE'
                ? 'border-l-4 border-l-verified border-border'
                : scheme.outcome === 'NEEDS_INFO'
                ? 'border-l-4 border-l-saffron border-border'
                : scheme.outcome === 'SOURCE_CONFLICT'
                ? 'border-l-4 border-l-conflict border-border'
                : 'border-border';

            const pillConfig =
              scheme.outcome === 'ELIGIBLE'
                ? {
                    label: 'Eligible',
                    icon: <CheckCircle2 className="w-3 h-3 shrink-0" />,
                    cls: 'bg-verified text-white',
                  }
                : scheme.outcome === 'NEEDS_INFO'
                ? {
                    label: 'Needs Info',
                    icon: <HelpCircle className="w-3 h-3 shrink-0" />,
                    cls: 'bg-saffron text-white',
                  }
                : scheme.outcome === 'SOURCE_CONFLICT'
                ? {
                    label: 'Conflict',
                    icon: <GitCompareArrows className="w-3 h-3 shrink-0" />,
                    cls: 'bg-conflict text-white',
                  }
                : {
                    label: 'Not Matched',
                    icon: <MinusCircle className="w-3 h-3 shrink-0" />,
                    cls: 'bg-slate-700 text-white',
                  };

            return (
              <article
                key={scheme.id}
                data-scheme-id={scheme.id}
                data-outcome={scheme.outcome}
                className={`h-full rounded-card bg-white border ${borderAccent} p-3 sm:p-4 shadow-card flex flex-col justify-between gap-2.5 min-w-0`}
              >
                <div className="space-y-1.5 min-w-0">
                  {/* Compact Outcome Pill + Benefit */}
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${pillConfig.cls}`}
                    >
                      {pillConfig.icon}
                      <span>{pillConfig.label}</span>
                    </span>
                    <span className="font-mono font-bold text-[11px] sm:text-xs text-primary-dark">
                      {scheme.benefitSummary.replace(' (Synthetic)', '')}
                    </span>
                  </div>

                  {/* Scheme Title + Clean Short Status Line */}
                  <h3 className="font-display font-bold text-[13px] sm:text-[15px] text-ink leading-snug break-words">
                    {scheme.name.replace(' (DEMO)', '')}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-ink-muted leading-snug break-words">
                    {scheme.outcome === 'NEEDS_INFO' && scheme.missingFieldLabel
                      ? `Needs: ${scheme.missingFieldLabel}`
                      : scheme.statusLine}
                  </p>

                  {scheme.staleBrochureNote && (
                    <p className="text-[10.5px] text-conflict font-semibold leading-snug">
                      Stale Brochure mode active
                    </p>
                  )}

                  {/* Inline Missing Info Drawer (Only opens when Add Info is clicked!) */}
                  {isInlineOpen && scheme.outcome === 'NEEDS_INFO' && scheme.missingFieldKey && (
                    <div className="mt-1 border-l-2 border-saffron bg-saffron-soft/75 pl-2 pr-2 py-2 space-y-1.5 rounded-r-lg">
                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-1.5">
                        <input
                          type="number"
                          step={scheme.missingFieldKey === 'landHectares' ? '0.1' : '1'}
                          min={0}
                          aria-label={`Supply ${scheme.missingFieldLabel} for ${scheme.name}`}
                          placeholder={
                            scheme.missingFieldKey === 'landHectares'
                              ? 'e.g. 1.4 ha'
                              : scheme.missingFieldKey === 'annualIncome'
                              ? 'e.g. 90000'
                              : 'e.g. 62 yrs'
                          }
                          value={inlineInputs[scheme.id] ?? ''}
                          onChange={(e) =>
                            setInlineInputs((prev) => ({
                              ...prev,
                              [scheme.id]: e.target.value,
                            }))
                          }
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              handleInlineSupplySubmit(scheme);
                            }
                          }}
                          className="w-full min-w-0 min-h-[38px] px-2 py-1 rounded-lg border border-saffron/50 bg-white text-base sm:text-xs font-semibold text-ink focus:outline-none focus:ring-2 focus:ring-saffron"
                        />
                        <button
                          type="button"
                          onClick={() => handleInlineSupplySubmit(scheme)}
                          className="w-full sm:w-auto min-h-[38px] px-3 py-1.5 rounded-lg bg-saffron hover:bg-saffron-dark text-white font-display font-bold text-xs transition-colors shrink-0"
                        >
                          Check
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Uniform Card Action Footer */}
                <div className="pt-2 border-t border-border/60 space-y-2 mt-auto">
                  <div className="flex items-center justify-between gap-1.5">
                    <button
                      type="button"
                      onClick={() => toggleExpand(scheme.id)}
                      aria-expanded={isExpanded}
                      className="min-h-[34px] inline-flex items-center gap-1 text-[11px] font-bold text-primary hover:text-primary-dark"
                    >
                      {isExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5 shrink-0" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5 shrink-0" />
                      )}
                      <span>
                        {isExpanded
                          ? 'Hide'
                          : scheme.outcome === 'NOT_CURRENTLY_MATCHED'
                          ? 'Why not?'
                          : 'Details'}
                      </span>
                    </button>

                    {scheme.outcome === 'NEEDS_INFO' && scheme.missingFieldKey && (
                      <button
                        type="button"
                        onClick={() =>
                          setInlineOpen((prev) => ({ ...prev, [scheme.id]: !prev[scheme.id] }))
                        }
                        className="min-h-[34px] px-2.5 py-1 rounded-lg bg-saffron text-white text-[11px] font-bold hover:bg-saffron-dark transition-colors"
                      >
                        {isInlineOpen ? 'Close' : 'Add Info'}
                      </button>
                    )}

                    {scheme.conflictDocs && onGoToCirculars && (
                      <button
                        type="button"
                        onClick={onGoToCirculars}
                        className="min-h-[34px] inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-border bg-surface-warm text-ink text-[11px] font-semibold hover:bg-white transition-colors"
                      >
                        <ExternalLink className="w-3 h-3 shrink-0" />
                        <span>Compare</span>
                      </button>
                    )}

                    {scheme.outcome === 'ELIGIBLE' && (
                      <button
                        type="button"
                        onClick={() => setApplyTarget(scheme)}
                        aria-label={`Proceed to Apply for ${scheme.name}`}
                        className="min-h-[36px] inline-flex items-center justify-center gap-1 px-3 py-1 rounded-lg bg-verified hover:bg-[#0d5832] text-white font-display font-bold text-[11.5px] shadow-sm transition-colors"
                      >
                        <span className="sm:hidden">Apply</span>
                        <span className="hidden sm:inline">Proceed to Apply</span>
                        <ArrowRight className="w-3 h-3 shrink-0" />
                      </button>
                    )}
                  </div>

                  {isExpanded && (
                    <div className="pt-2 border-t border-border/60 space-y-1.5 text-[11px] leading-relaxed">
                      <p className="text-ink break-words">{scheme.ruleExplanation}</p>
                      <p className="text-ink-muted break-words">
                        <strong className="text-ink">Change this:</strong> {scheme.whatWouldChangeThis}
                      </p>
                      <p className="text-ink-muted break-words">
                        <strong className="text-ink">Docs:</strong> {scheme.requiredDocs.join(', ')}
                      </p>
                      <div className="pt-0.5">
                        <ProvenanceChip provenance={scheme.provenance} />
                      </div>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Explicit Consent Modal / Mobile Bottom Sheet */}
      <ApplyConsentModal
        scheme={applyTarget}
        onClose={() => setApplyTarget(null)}
        onSubmitted={(app) => {
          setRecentAppBanner(app);
          onGoToApplications?.();
        }}
      />
    </div>
  );
};
