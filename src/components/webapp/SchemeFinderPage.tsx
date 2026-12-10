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
  PERSONA_PRESETS,
  formatINR,
  parseCitizenUtterance,
} from '../../engine/eligibilityEngine';
import { SubmittedApplication, useWebsite } from '../../state/websiteStore';
import { OutcomeBadge, ProvenanceChip } from '../ui/Badges';
import { ApplyConsentModal } from './ApplyConsentModal';

export interface SchemeFinderPageProps {
  onGoToApplications?: () => void;
  onGoToDocuments?: () => void;
  onGoToCirculars?: () => void;
}

type OutcomeFilter = 'ALL' | OutcomeStatus;

const HERO_COPY: Record<
  Language,
  {
    eyebrow: string;
    title: string;
    subtitle: string;
    micCta: string;
    micListening: string;
    placeholder: string;
    extractBtn: string;
    listenSummary: string;
  }
> = {
  hinglish: {
    eyebrow: 'हिन्दी / Hinglish / English · Civic Eligibility Portal',
    title: 'Apni Sarkari Yojana Patrata Jaanein',
    subtitle:
      'Bolkar ya likhkar apni jankari batayein. Rule engine turant 8 demo yojanaon par verified clause ke saath patrata check karta hai.',
    micCta: 'Speak Now',
    micListening: 'Sun rahe hain... Boliye',
    placeholder:
      'Type or speak: "Main Jaipur ka chhota kisan hoon, beti college ja rahi hai, income 90000"',
    extractBtn: 'Check Schemes',
    listenSummary: 'Listen to Summary',
  },
  hi: {
    eyebrow: 'हिन्दी / Hinglish / English · जन-कल्याण पात्रता पोर्टल',
    title: 'सरकारी योजनाओं की पात्रता जाँचें',
    subtitle:
      'बोलकर या लिखकर अपनी जानकारी दें। नियम इंजन तुरंत 8 डेमो योजनाओं पर सटीक क्लॉज़ और स्रोत प्रमाण के साथ जांच करता है।',
    micCta: 'Speak Now (बोलें)',
    micListening: 'सुन रहे हैं... बोलिए',
    placeholder:
      'लिखें या बोलें: "मैं जयपुर का छोटा किसान हूँ, बेटी कॉलेज जा रही है, आय 90000"',
    extractBtn: 'योजनाएं जाँचें',
    listenSummary: 'Listen to Summary',
  },
  en: {
    eyebrow: 'हिन्दी / Hinglish / English · Public-Service Eligibility Screener',
    title: 'Check Welfare Scheme Eligibility With Citations',
    subtitle:
      'Speak in Hindi, Hinglish, or English or edit your profile below. Every verdict is computed deterministically with official clause citations.',
    micCta: 'Speak Now',
    micListening: 'Listening... Speak now',
    placeholder:
      'Type or speak: "Main Jaipur ka chhota kisan hoon, beti college ja rahi hai, income 90000"',
    extractBtn: 'Check Schemes',
    listenSummary: 'Listen to Summary',
  },
};

const SAMPLE_VOICE_UTTERANCE =
  'Main Jaipur ka chhota kisan hoon, beti college ja rahi hai, income 90000';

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
    activePresetId,
    lastUtterance,
    updateProfile,
    applyPersonaPreset,
    applyUtterance,
    useStaleBrochure,
    setUseStaleBrochure,
    evaluatedSchemes,
  } = useWebsite();

  const copy = HERO_COPY[language];
  const [queryText, setQueryText] = useState<string>(lastUtterance);
  const [listening, setListening] = useState<boolean>(false);
  const [voiceNote, setVoiceNote] = useState<string>('');
  const [filter, setFilter] = useState<OutcomeFilter>('ALL');
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});
  const [inlineInputs, setInlineInputs] = useState<Record<string, string>>({});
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

    const applyCapturedVoice = (transcript: string, fallbackUsed: boolean) => {
      setListening(false);
      setQueryText(transcript);
      const parsed = applyUtterance(transcript);
      setVoiceNote(
        fallbackUsed
          ? `Simulated Hinglish voice capture: "${transcript}" (${parsed.detectedSignals.length} fields updated)`
          : `Voice captured: "${transcript}" (${parsed.detectedSignals.length} fields updated)`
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
            applyCapturedVoice(SAMPLE_VOICE_UTTERANCE, true);
          }
        }, 2500);

        rec.onresult = (event) => {
          if (finished) return;
          finished = true;
          window.clearTimeout(fallbackTimer);
          const transcript =
            event.results?.[0]?.[0]?.transcript?.trim() || SAMPLE_VOICE_UTTERANCE;
          applyCapturedVoice(transcript, false);
        };

        rec.onerror = () => {
          if (finished) return;
          finished = true;
          window.clearTimeout(fallbackTimer);
          applyCapturedVoice(SAMPLE_VOICE_UTTERANCE, true);
        };

        rec.start();
        return;
      } catch {
        // fall through to Hinglish voice fallback
      }
    }

    window.setTimeout(() => {
      applyCapturedVoice(SAMPLE_VOICE_UTTERANCE, true);
    }, 650);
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

      {/* 1. Warm Asymmetric Civic Hero + Mobile-Friendly Voice/Text Intake */}
      <section className="rounded-sheet bg-primary-dark text-white p-4 sm:p-7 shadow-elevated space-y-4 sm:space-y-5 min-w-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-end">
          <div className="lg:col-span-9 space-y-1.5 min-w-0">
            <p className="text-xs font-semibold tracking-wide text-amber-200">
              {copy.eyebrow}
            </p>
            <h1 className="font-display font-extrabold text-xl sm:text-3xl tracking-tight leading-snug">
              {copy.title}
            </h1>
            <p className="text-sm sm:text-base text-cyan-100/95 leading-relaxed max-w-3xl">
              {copy.subtitle}
            </p>
          </div>

          <div className="lg:col-span-3 flex lg:justify-end">
            <button
              type="button"
              onClick={handleListenSummary}
              className="min-h-[44px] w-full lg:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white text-sm font-semibold transition-colors"
            >
              <Volume2 className="w-4 h-4 text-amber-300 shrink-0" />
              <span>{copy.listenSummary}</span>
            </button>
          </div>
        </div>

        {/* Mobile Stacked / Desktop Inline Voice + Search Bar */}
        <form onSubmit={handleExtractSubmit} className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:flex-wrap lg:flex-nowrap items-stretch gap-2.5 bg-white p-2.5 sm:p-2 rounded-2xl shadow-card text-ink">
            <button
              type="button"
              onClick={handleSpeakNow}
              className={`w-full sm:w-auto min-h-[50px] sm:min-h-[48px] inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl font-display font-bold text-base transition-all shrink-0 ${
                listening
                  ? 'bg-conflict text-white animate-pulse'
                  : 'bg-saffron hover:bg-saffron-dark text-white shadow-sm'
              }`}
            >
              <Mic className="w-5 h-5 shrink-0" />
              <span>{listening ? copy.micListening : copy.micCta}</span>
            </button>

            <div className="relative flex-1 min-w-0">
              <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                aria-label="Describe your situation in Hindi, Hinglish, or English"
                value={queryText}
                onChange={(e) => handleQueryChange(e.target.value)}
                placeholder={copy.placeholder}
                className="w-full min-h-[48px] pl-10 pr-3.5 py-3 rounded-xl bg-surface-warm/60 border border-border/70 sm:border-0 text-base sm:text-sm text-ink placeholder:text-ink-muted/75 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white"
              />
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-primary hover:bg-primary-dark text-white font-display font-bold text-sm sm:text-base transition-colors shrink-0"
            >
              <Send className="w-4 h-4 shrink-0" />
              <span>{copy.extractBtn}</span>
            </button>
          </div>

          {/* Detected Slots / Try Example */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-cyan-100">
            {liveParsePreview.detectedSignals.length > 0 ? (
              <>
                <span className="inline-flex items-center gap-1 font-semibold text-amber-200">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>Captured:</span>
                </span>
                {liveParsePreview.detectedSignals.map((sig) => (
                  <span
                    key={sig}
                    className="px-2.5 py-1 rounded-md bg-white/15 text-white font-medium"
                  >
                    {sig}
                  </span>
                ))}
              </>
            ) : (
              <span className="break-words">
                Example:{' '}
                <button
                  type="button"
                  onClick={() => {
                    setQueryText(SAMPLE_VOICE_UTTERANCE);
                    applyUtterance(SAMPLE_VOICE_UTTERANCE);
                  }}
                  className="underline font-medium text-amber-200 hover:text-white text-left"
                >
                  "{SAMPLE_VOICE_UTTERANCE}"
                </button>
              </span>
            )}
          </div>

          {voiceNote && (
            <div className="rounded-xl bg-white/15 border border-white/20 px-3.5 py-2 text-xs text-white font-medium break-words">
              {voiceNote}
            </div>
          )}
        </form>

        {/* Quick Sample Citizen Personas: Clean 2-col Mobile / 4-col Desktop Grid */}
        <div className="pt-3 border-t border-white/15 space-y-2">
          <span className="text-xs font-semibold text-cyan-100 block">
            Sample Citizens:
          </span>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
            {PERSONA_PRESETS.map((preset) => {
              const isActive = activePresetId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    applyPersonaPreset(preset.id);
                    setQueryText('');
                    setVoiceNote('');
                  }}
                  className={`min-h-[48px] px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all border text-left min-w-0 ${
                    isActive
                      ? 'bg-white text-primary-dark border-white shadow-sm'
                      : 'bg-white/10 text-white border-white/20 hover:bg-white/20'
                  }`}
                >
                  <div className="leading-snug break-words">{preset.label[language]}</div>
                  <div
                    className={`text-[11px] font-normal mt-0.5 leading-snug break-words ${
                      isActive ? 'text-ink-muted' : 'text-cyan-100/80'
                    }`}
                  >
                    {preset.description[language]}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Clean Editable Citizen Profile Strip */}
      <section className="rounded-card bg-white border border-border p-4 sm:p-5 shadow-card space-y-4 min-w-0">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-border/70">
          <div className="min-w-0">
            <h2 className="font-display font-bold text-base sm:text-lg text-ink break-words">
              Citizen Details: {profile.name}{' '}
              <span className="font-mono text-sm font-normal text-ink-muted">
                ({profile.maskedId})
              </span>
            </h2>
            <p className="text-xs text-ink-muted mt-0.5">
              Update any field below. All 8 schemes recompute instantly from published rules.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setUseStaleBrochure(!useStaleBrochure)}
            className={`w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors shrink-0 ${
              useStaleBrochure
                ? 'bg-conflict-soft text-conflict border-conflict/40'
                : 'bg-surface-warm text-ink border-border hover:border-primary/50'
            }`}
          >
            <GitCompareArrows className="w-4 h-4 shrink-0" />
            <span className="truncate">
              {useStaleBrochure
                ? 'Rule Source: Stale Brochure (₹1,50,000)'
                : 'Rule Source: Official Circular (Rank 2)'}
            </span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
          <label className="block min-w-0">
            <span className="text-xs font-semibold text-ink-muted block mb-1">District</span>
            <input
              type="text"
              list="rajasthan-districts"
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

        {/* Household Checkboxes & Quick Income Presets */}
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

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-ink-muted font-medium">Quick Income:</span>
            {[85000, 120000, 210000].map((amt) => (
              <button
                key={amt}
                type="button"
                onClick={() => updateProfile({ annualIncome: amt })}
                className={`min-h-[44px] px-3 py-1.5 rounded-lg font-mono font-semibold border transition-colors ${
                  profile.annualIncome === amt
                    ? 'bg-primary text-white border-primary'
                    : 'bg-surface-warm text-ink border-border hover:border-primary/50'
                }`}
              >
                {formatINR(amt)}
              </button>
            ))}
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredSchemes.map((scheme) => {
            const isExpanded = Boolean(expandedCards[scheme.id]);
            const borderAccent =
              scheme.outcome === 'ELIGIBLE'
                ? 'border-l-4 border-l-verified border-border'
                : scheme.outcome === 'NEEDS_INFO'
                ? 'border-l-4 border-l-saffron border-border'
                : scheme.outcome === 'SOURCE_CONFLICT'
                ? 'border-l-4 border-l-conflict border-border'
                : 'border-border';

            return (
              <article
                key={scheme.id}
                data-scheme-id={scheme.id}
                data-outcome={scheme.outcome}
                className={`rounded-card bg-white border ${borderAccent} p-4 sm:p-5 shadow-card flex flex-col justify-between gap-4 min-w-0`}
              >
                <div className="space-y-3 min-w-0">
                  {/* Outcome + Authority Rank Line */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2">
                    <div className="shrink-0">
                      <OutcomeBadge outcome={scheme.outcome} />
                    </div>
                    <span className="text-xs font-mono text-ink-muted">
                      Rank {scheme.provenance.authorityRank} {scheme.provenance.authorityName} ·{' '}
                      {scheme.matchedRulesCount}/{scheme.totalRulesCount} rules met
                    </span>
                  </div>

                  {/* Scheme Title & Benefit */}
                  <div className="min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-2">
                      <h3 className="font-display font-bold text-base sm:text-lg text-ink leading-snug break-words">
                        {scheme.name}
                      </h3>
                      <span className="font-mono font-bold text-sm text-primary-dark shrink-0">
                        {scheme.benefitSummary}
                      </span>
                    </div>
                    <p className="text-xs text-ink-muted mt-0.5 break-words">
                      {scheme.department} · {scheme.categoryTag}
                    </p>
                    <p className="text-sm text-ink mt-2 leading-relaxed break-words">
                      {scheme.summary}
                    </p>
                  </div>

                  {/* Status + Provenance */}
                  <div className="pt-2.5 border-t border-border/70 space-y-2">
                    <p className="text-xs font-semibold text-ink">{scheme.statusLine}</p>
                    <ProvenanceChip provenance={scheme.provenance} />
                  </div>

                  {/* Stale Brochure Warning Note if present */}
                  {scheme.staleBrochureNote && (
                    <p className="border-l-2 border-conflict pl-3 text-xs text-conflict font-medium">
                      {scheme.staleBrochureNote}
                    </p>
                  )}

                  {/* Conflict Diff Summary for SOURCE_CONFLICT */}
                  {scheme.outcome === 'SOURCE_CONFLICT' && scheme.conflictDocs && (
                    <div className="border-l-2 border-conflict bg-conflict-soft/50 pl-3 pr-2 py-2 space-y-1 text-xs rounded-r-lg">
                      <p className="font-bold text-conflict">
                        Held for Human Review: Two Rank-2 rules conflict
                      </p>
                      <p className="text-ink break-words">
                        Doc A: {scheme.conflictDocs.brochureSourceLabel} (
                        {scheme.conflictDocs.brochureDate})
                      </p>
                      <p className="text-ink break-words">
                        Doc B: {scheme.conflictDocs.circularSourceLabel} (
                        {scheme.conflictDocs.circularDate})
                      </p>
                    </div>
                  )}

                  {/* Inline "Supply Missing Info" right on NEEDS_INFO cards */}
                  {scheme.outcome === 'NEEDS_INFO' && scheme.missingFieldKey && (
                    <div className="border-l-2 border-saffron bg-saffron-soft/65 pl-3 pr-3 py-3 space-y-2 rounded-r-xl">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-saffron-dark">
                        <HelpCircle className="w-4 h-4 shrink-0" />
                        <span>Missing Info: {scheme.missingFieldLabel}</span>
                      </div>
                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                        <input
                          type="number"
                          step={scheme.missingFieldKey === 'landHectares' ? '0.1' : '1'}
                          min={0}
                          aria-label={`Supply ${scheme.missingFieldLabel} for ${scheme.name}`}
                          placeholder={
                            scheme.missingFieldKey === 'landHectares'
                              ? 'Enter hectares (e.g. 1.4)'
                              : scheme.missingFieldKey === 'annualIncome'
                              ? 'Enter annual income (e.g. 90000)'
                              : 'Enter age in years (e.g. 62)'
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
                          className="flex-1 min-h-[44px] px-3 py-2 rounded-lg border border-saffron/50 bg-white text-base sm:text-sm font-semibold text-ink focus:outline-none focus:ring-2 focus:ring-saffron"
                        />
                        <button
                          type="button"
                          onClick={() => handleInlineSupplySubmit(scheme)}
                          className="w-full sm:w-auto min-h-[44px] px-4 py-2 rounded-lg bg-saffron hover:bg-saffron-dark text-white font-display font-bold text-sm transition-colors shrink-0"
                        >
                          Update &amp; Re-check
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Expandable Why Matched / Why Not Matched */}
                  <div className="border-t border-border/70 pt-2">
                    <button
                      type="button"
                      onClick={() => toggleExpand(scheme.id)}
                      aria-expanded={isExpanded}
                      className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-primary-dark text-left"
                    >
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4 shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 shrink-0" />
                      )}
                      <span>
                        {scheme.outcome === 'NOT_CURRENTLY_MATCHED'
                          ? 'Why Not Matched & What Would Change This'
                          : 'Why Matched & What Would Change This'}
                      </span>
                    </button>

                    {isExpanded && (
                      <div className="mt-2 pt-2.5 border-t border-border/60 space-y-2 text-xs leading-relaxed">
                        <p className="text-ink break-words">
                          <strong>Rule Reason:</strong> {scheme.ruleExplanation}
                        </p>
                        <p className="text-ink-muted break-words">
                          <strong className="text-ink">What Would Change This:</strong>{' '}
                          {scheme.whatWouldChangeThis}
                        </p>
                        <p className="text-ink-muted break-words">
                          <strong className="text-ink">Documents Needed:</strong>{' '}
                          {scheme.requiredDocs.join(', ')}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-3 border-t border-border/70">
                  <span className="text-xs font-mono text-ink-muted">
                    {scheme.decidedBy === 'HUMAN' ? 'Human Review Required' : 'Rule Verdict'}
                  </span>

                  <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2">
                    {scheme.conflictDocs && onGoToCirculars && (
                      <button
                        type="button"
                        onClick={onGoToCirculars}
                        className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border border-border bg-surface-warm text-ink text-xs font-semibold hover:bg-white transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                        <span>Compare Rules</span>
                      </button>
                    )}

                    {scheme.outcome === 'ELIGIBLE' && (
                      <button
                        type="button"
                        onClick={() => setApplyTarget(scheme)}
                        className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-verified hover:bg-[#0d5832] text-white font-display font-bold text-sm shadow-sm transition-colors"
                      >
                        <span>Proceed to Apply</span>
                        <ArrowRight className="w-4 h-4 shrink-0" />
                      </button>
                    )}
                  </div>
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
