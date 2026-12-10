import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { PhoneViewport, PhoneBezelCanvas } from '../components/ui/PhoneFrame';
import { S01Hero } from '../components/screens/S01Hero';
import { S03aVoiceIntake } from '../components/screens/S03aVoiceIntake';
import { S03bShortlist } from '../components/screens/S03bShortlist';
import { S03cConflict } from '../components/screens/S03cConflict';
import { S03dDocuments } from '../components/screens/S03dDocuments';
import { S03eConsent } from '../components/screens/S03eConsent';
import { S05aTracking } from '../components/screens/S05aTracking';
import { S05bOperatorConsole } from '../components/screens/S05bOperatorConsole';
import { S07aAuditChain } from '../components/screens/S07aAuditChain';
import { S07bSafetyBoard } from '../components/screens/S07bSafetyBoard';
import { S09EvalDashboard } from '../components/screens/S09EvalDashboard';
import { S10Filmstrip } from '../components/screens/S10Filmstrip';
import { S03Composite, S08Composite } from '../components/screens/Composites';
import { PsCoverageMatrix } from '../components/screens/PsCoverageMatrix';
import { ArchitectureSvg } from '../components/diagrams/ArchitectureSvg';
import { WorkflowSvg } from '../components/diagrams/WorkflowSvg';

export const ShotRunnerPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  switch (id) {
    case 's01-hero':
      return <S01Hero />;

    case 's03-composite':
      return <S03Composite />;

    case 's03a-intake':
      return (
        <PhoneViewport>
          <S03aVoiceIntake />
        </PhoneViewport>
      );

    case 's03a-intake-slide':
      return (
        <PhoneBezelCanvas
          slideTag="SLIDE 03a · VOICE INTAKE"
          title="Hinglish Voice Intake & Mandatory Read-Back"
          subtitle="Built for low-literacy citizens: speaks back extracted numbers in plain Hindi/Hinglish with oversized Yes/No tap targets."
          highlights={[
            'Sparkle badge clearly marks Intake Agent (LLM) — extraction & explanation only',
            'Confidence meters flag pending annual income before deterministic rules run',
            'Mandatory spoken + visual read-back prevents silent ASR numeric errors',
          ]}
        >
          <S03aVoiceIntake />
        </PhoneBezelCanvas>
      );

    case 's03b-shortlist':
      return (
        <PhoneViewport>
          <S03bShortlist />
        </PhoneViewport>
      );

    case 's03b-shortlist-slide':
      return (
        <PhoneBezelCanvas
          slideTag="SLIDE 03b · ELIGIBILITY VERIFIER"
          title="Rules Decide Eligibility — Not the LLM"
          subtitle="Every verdict is assigned by reviewed JSONLogic rules across four explicit outcomes with verifiable counterfactuals."
          highlights={[
            'Four explicit outcomes with icons + labels: ELIGIBLE, NOT_CURRENTLY_MATCHED, NEEDS_INFO, SOURCE_CONFLICT',
            'Cites exact Dept. Circular, effective date, and Clause ID (DEMO-KS-2.1)',
            '"What would change this" only states verifiable citizen facts — never advises gaming',
          ]}
        >
          <S03bShortlist />
        </PhoneBezelCanvas>
      );

    case 's03c-conflict':
      return (
        <div className="w-[1440px] h-[900px] overflow-hidden bg-canvas">
          <S03cConflict />
        </div>
      );

    case 's03d-documents':
      return (
        <PhoneViewport>
          <S03dDocuments />
        </PhoneViewport>
      );

    case 's03d-documents-slide':
      return (
        <PhoneBezelCanvas
          slideTag="SLIDE 03d · DOCUMENT PRE-AUDIT"
          title="Pre-Audit Catches Rejections Before Submission"
          subtitle="Detects expired certificates, auto-compresses oversized PDFs, allows OCR edits, and falls back when DigiLocker fails."
          highlights={[
            'Expired income certificate triggers visible Re-plan: inserts "Renew at e-Mitra" as Step #1',
            'Compresses 6.8 MB scan down to 1.4 MB (Synthetic) while verifying 300 DPI legibility',
            'DigiLocker (Simulated) failure gracefully falls back to Device Upload + OCR correction',
          ]}
        >
          <S03dDocuments />
        </PhoneBezelCanvas>
      );

    case 's03e-consent':
      return (
        <PhoneViewport>
          <S03eConsent />
        </PhoneViewport>
      );

    case 's03e-consent-slide':
      return (
        <PhoneBezelCanvas
          slideTag="SLIDE 03e · EXPLICIT CONSENT GATE"
          title="Hard Consent Gate Before Any Submission"
          subtitle="Nothing leaves the citizen session until the user sees every field, its provenance, and approves by tap or voice."
          highlights={[
            'Displays destination (GovPortal Simulated) and exact field-by-field source provenance',
            'Only the deterministic Tracking Agent can submit — strictly requires a signed consent token',
            'Dual 48px+ accessible buttons support both tap and spoken approval ("Haan Bhejo")',
          ]}
        >
          <S03eConsent />
        </PhoneBezelCanvas>
      );

    case 's04-architecture':
      return <ArchitectureSvg />;

    case 's05-workflow':
      return <WorkflowSvg />;

    case 's05a-tracking':
      return (
        <PhoneViewport>
          <S05aTracking />
        </PhoneViewport>
      );

    case 's05a-tracking-slide':
      return (
        <PhoneBezelCanvas
          slideTag="SLIDE 05a · RESILIENT TRACKING"
          title="503 Timeout Recovery & e-Mitra Handoff"
          subtitle="Idempotent retries prevent duplicate submissions during portal outages, with offline-ready CSC/e-Mitra fallback."
          highlights={[
            'GovPortal 503 timeout triggers deterministic retry using the same idempotency key',
            'Live status stepper (Submitted → In process → Ready) + deadline reminder chip',
            'Generates a one-page masked counter summary for local e-Mitra / CSC fallback',
          ]}
        >
          <S05aTracking />
        </PhoneBezelCanvas>
      );

    case 's05b-operator':
      return (
        <div className="w-[1440px] h-[900px] overflow-hidden bg-canvas">
          <S05bOperatorConsole />
        </div>
      );

    case 's07a-audit-verified':
      return (
        <div className="w-[1440px] h-[900px] overflow-hidden bg-canvas">
          <S07aAuditChain forceTampered={false} />
        </div>
      );

    case 's07a-audit-tampered':
      return (
        <div className="w-[1440px] h-[900px] overflow-hidden bg-canvas">
          <S07aAuditChain forceTampered={true} />
        </div>
      );

    case 's07b-safety':
      return (
        <div className="w-[1440px] h-[900px] overflow-hidden bg-canvas">
          <S07bSafetyBoard />
        </div>
      );

    case 's08-composite':
      return <S08Composite />;

    case 's09-eval':
      return (
        <div className="w-[1440px] h-[900px] overflow-hidden bg-canvas">
          <S09EvalDashboard />
        </div>
      );

    case 's10-filmstrip':
      return <S10Filmstrip />;

    case 'ps-coverage':
      return <PsCoverageMatrix />;

    default:
      return (
        <div className="min-h-screen bg-canvas flex flex-col items-center justify-center p-8 text-center">
          <h1 className="font-display font-bold text-2xl text-ink">
            Unknown shot route: <code className="font-mono text-primary">{id}</code>
          </h1>
          <Link
            to="/gallery"
            className="mt-4 px-5 py-2.5 rounded-xl bg-primary text-white font-semibold text-sm"
          >
            Return to Slide Gallery
          </Link>
        </div>
      );
  }
};
