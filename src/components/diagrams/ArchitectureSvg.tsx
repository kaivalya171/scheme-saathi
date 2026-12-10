import React from 'react';
import { PrototypeRibbon } from '../ui/PrototypeRibbon';

const FONT_DISPLAY = '"Plus Jakarta Sans", "Noto Sans Devanagari", Inter, sans-serif';
const FONT_SANS = 'Inter, "Noto Sans Devanagari", system-ui, sans-serif';
const FONT_MONO = '"JetBrains Mono", monospace';

export const ArchitectureSvg: React.FC = () => {
  return (
    <div className="w-[1920px] h-[1080px] bg-canvas text-ink flex flex-col overflow-hidden select-none">
      <PrototypeRibbon rightTag="S04 · System Architecture" />

      <svg
        viewBox="0 0 1920 1044"
        width="1920"
        height="1044"
        className="w-full flex-1 block"
        role="img"
        aria-label="Scheme Saathi Multi-Agent System Architecture"
      >
        <defs>
          {/* Subtle grid backdrop */}
          <pattern id="archGrid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path
              d="M 48 0 L 0 0 0 48"
              fill="none"
              stroke="#0D5265"
              strokeWidth="0.7"
              strokeOpacity="0.06"
            />
          </pattern>

          {/* Soft shadows */}
          <filter id="cardShadow" x="-4%" y="-4%" width="108%" height="112%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#073847" floodOpacity="0.10" />
          </filter>

          {/* Arrow Markers */}
          <marker id="arrowTeal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#0D5265" />
          </marker>
          <marker id="arrowIndigo" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#4338CA" />
          </marker>
          <marker id="arrowSaffron" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#D96B08" />
          </marker>
          <marker id="arrowGreen" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#116D3F" />
          </marker>
          <marker id="arrowMuted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#3E5260" />
          </marker>
        </defs>

        {/* Canvas Base */}
        <rect width="1920" height="1044" fill="#F6F2EA" />
        <rect width="1920" height="1044" fill="url(#archGrid)" />

        {/* ===================== HEADER & LEGEND BAND (y: 16..102) ===================== */}
        <text x="48" y="50" fontFamily={FONT_DISPLAY} fontSize="29" fontWeight="800" fill="#073847">
          System Architecture — Bounded Agents &amp; Rules
        </text>
        <text x="48" y="80" fontFamily={FONT_SANS} fontSize="14.5" fontWeight="500" fill="#3E5260">
          LangGraph orchestrates 5 bounded agents · Rules decide eligibility · 3 Saffron Human Checkpoints
        </text>

        {/* Legend Box */}
        <g filter="url(#cardShadow)">
          <rect x="850" y="18" width="1022" height="76" rx="14" fill="#FFFFFF" stroke="#DED5C7" strokeWidth="1.5" />
          {/* Item 1: LLM */}
          <rect x="872" y="34" width="32" height="24" rx="6" fill="#EAE9FE" stroke="#4338CA" strokeWidth="2" />
          <text x="888" y="51" textAnchor="middle" fontFamily={FONT_SANS} fontSize="13" fontWeight="700" fill="#4338CA">✦</text>
          <text x="914" y="47" fontFamily={FONT_SANS} fontSize="13" fontWeight="700" fill="#0E1B24">LLM Step</text>
          <text x="914" y="65" fontFamily={FONT_SANS} fontSize="11" fill="#3E5260">Extract / OCR / Explain only</text>

          {/* Item 2: Deterministic */}
          <rect x="1095" y="34" width="32" height="24" rx="6" fill="#E0F1F5" stroke="#0D5265" strokeWidth="2" />
          <text x="1111" y="51" textAnchor="middle" fontFamily={FONT_SANS} fontSize="13" fontWeight="700" fill="#0D5265">⚙</text>
          <text x="1137" y="47" fontFamily={FONT_SANS} fontSize="13" fontWeight="700" fill="#0E1B24">Deterministic Rule / Code</text>
          <text x="1137" y="65" fontFamily={FONT_SANS} fontSize="11" fill="#3E5260">JSONLogic · Orchestrator · Submit</text>

          {/* Item 3: Human */}
          <rect x="1365" y="34" width="32" height="24" rx="6" fill="#FEF1DF" stroke="#D96B08" strokeWidth="2.2" />
          <text x="1381" y="51" textAnchor="middle" fontFamily={FONT_SANS} fontSize="13" fontWeight="700" fill="#9A4204">⚑</text>
          <text x="1407" y="47" fontFamily={FONT_SANS} fontSize="13" fontWeight="700" fill="#9A4204">Human Approval (1–3)</text>
          <text x="1407" y="65" fontFamily={FONT_SANS} fontSize="11" fill="#3E5260">Consent · Operator · e-Mitra</text>

          {/* Item 4: Simulated */}
          <rect x="1620" y="34" width="36" height="24" rx="6" fill="#FCF8F0" stroke="#3E5260" strokeWidth="2" strokeDasharray="5 4" />
          <text x="1666" y="47" fontFamily={FONT_SANS} fontSize="13" fontWeight="700" fill="#0E1B24">Dashed Border</text>
          <text x="1666" y="65" fontFamily={FONT_SANS} fontSize="11" fill="#3E5260">Simulated External System</text>
        </g>

        {/* ===================== CONNECTORS (DRAWN BEHIND NODES) ===================== */}
        {/* Citizen Chat -> Intake Agent */}
        <line x1="330" y1="196" x2="386" y2="196" stroke="#4338CA" strokeWidth="2.5" markerEnd="url(#arrowIndigo)" />
        <text x="358" y="186" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10" fontWeight="600" fill="#4338CA">Voice</text>

        {/* Citizen Chat -> Consent Gate (#1) */}
        <path d="M 189 275 L 189 302 L 535 302 L 535 326" fill="none" stroke="#D96B08" strokeWidth="2.5" markerEnd="url(#arrowSaffron)" />
        <rect x="285" y="291" width="142" height="20" rx="6" fill="#FEF1DF" stroke="#D96B08" strokeWidth="1" />
        <text x="356" y="305" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10" fontWeight="700" fill="#9A4204">Tap / Voice Approval</text>

        {/* Intake Agent <-> Orchestrator */}
        <path d="M 550 270 L 550 298 L 818 298 L 818 326" fill="none" stroke="#0D5265" strokeWidth="2.2" markerEnd="url(#arrowTeal)" markerStart="url(#arrowTeal)" />

        {/* Discovery Agent <-> Orchestrator */}
        <line x1="935" y1="274" x2="935" y2="326" stroke="#0D5265" strokeWidth="2.2" markerEnd="url(#arrowTeal)" markerStart="url(#arrowTeal)" />

        {/* Eligibility Verifier <-> Orchestrator */}
        <path d="M 1327 270 L 1327 298 L 1052 298 L 1052 326" fill="none" stroke="#0D5265" strokeWidth="2.2" markerEnd="url(#arrowTeal)" markerStart="url(#arrowTeal)" />

        {/* Consent Gate (#1) -> Orchestrator */}
        <line x1="680" y1="398" x2="741" y2="398" stroke="#D96B08" strokeWidth="2.5" markerEnd="url(#arrowSaffron)" />

        {/* Consent Gate (#1) -> Tracking Agent (Direct Signed Token Bus) */}
        <path d="M 535 470 L 535 538 L 1171 538" fill="none" stroke="#D96B08" strokeWidth="3" markerEnd="url(#arrowSaffron)" />
        <rect x="742" y="524" width="276" height="24" rx="8" fill="#FEF1DF" stroke="#D96B08" strokeWidth="1.5" />
        <text x="880" y="540" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11" fontWeight="700" fill="#9A4204">
          Requires Signed Consent Token (CNS-*)
        </text>

        {/* Orchestrator <-> Document Agent */}
        <path d="M 1115 376 L 1171 376" fill="none" stroke="#0D5265" strokeWidth="2.2" markerEnd="url(#arrowTeal)" markerStart="url(#arrowTeal)" />

        {/* Orchestrator <-> Tracking Agent */}
        <path d="M 1055 475 L 1055 504 L 1171 504" fill="none" stroke="#0D5265" strokeWidth="2.2" markerEnd="url(#arrowTeal)" markerStart="url(#arrowTeal)" />

        {/* Document Agent <-> Simulated DigiLocker */}
        <line x1="1490" y1="366" x2="1551" y2="366" stroke="#3E5260" strokeWidth="2.2" strokeDasharray="6 4" markerEnd="url(#arrowMuted)" markerStart="url(#arrowMuted)" />
        <text x="1522" y="356" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10" fontWeight="700" fill="#3E5260">e-KYC</text>

        {/* Tracking Agent <-> Simulated GovPortal */}
        <line x1="1490" y1="534" x2="1551" y2="534" stroke="#0D5265" strokeWidth="2.5" strokeDasharray="6 4" markerEnd="url(#arrowTeal)" markerStart="url(#arrowTeal)" />
        <text x="1522" y="524" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10" fontWeight="700" fill="#0D5265">Idemp.</text>

        {/* Orchestrator -> Lower Core Bus (y=605) */}
        <line x1="930" y1="475" x2="930" y2="605" stroke="#0D5265" strokeWidth="2.2" />
        <line x1="517" y1="605" x2="1360" y2="605" stroke="#0D5265" strokeWidth="2.2" />
        <line x1="517" y1="605" x2="517" y2="628" stroke="#0D5265" strokeWidth="2.2" markerEnd="url(#arrowTeal)" />
        <line x1="797" y1="605" x2="797" y2="628" stroke="#0D5265" strokeWidth="2.2" markerEnd="url(#arrowTeal)" />
        <line x1="1077" y1="605" x2="1077" y2="628" stroke="#0D5265" strokeWidth="2.2" markerEnd="url(#arrowTeal)" />
        <line x1="1360" y1="605" x2="1360" y2="628" stroke="#116D3F" strokeWidth="2.2" markerEnd="url(#arrowGreen)" />

        {/* Official Corpus -> Hybrid Retriever (routes cleanly below lower boxes at y=792) */}
        <path d="M 1713 767 L 1713 795 L 1077 795 L 1077 771" fill="none" stroke="#0D5265" strokeWidth="2.2" markerEnd="url(#arrowTeal)" />
        <rect x="1310" y="783" width="218" height="22" rx="6" fill="#E0F1F5" stroke="#0D5265" strokeWidth="1" />
        <text x="1419" y="798" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10" fontWeight="700" fill="#0D5265">
          Gazette &gt; Circular &gt; Brochure
        </text>

        {/* Operator Console (#2) -> Shared Case Record */}
        <path d="M 330 415 L 360 415 L 360 676 L 386 676" fill="none" stroke="#D96B08" strokeWidth="2.2" markerEnd="url(#arrowSaffron)" />
        <text x="352" y="555" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10" fontWeight="700" fill="#9A4204" transform="rotate(-90 352 555)">
          Masked PII · Doc Verify
        </text>

        {/* Shared Case Record / Conflict -> e-Mitra / CSC Counter (#3) */}
        <path d="M 390 722 L 360 722 L 360 642 L 334 642" fill="none" stroke="#D96B08" strokeWidth="2.2" markerEnd="url(#arrowSaffron)" />

        {/* ===================== LEFT COLUMN: CHANNELS & HUMAN POINTS #2, #3 ===================== */}
        {/* Citizen Chat (Simulated) */}
        <g filter="url(#cardShadow)">
          <rect x="48" y="130" width="282" height="145" rx="16" fill="#FFFFFF" stroke="#3E5260" strokeWidth="2.2" strokeDasharray="8 6" />
          <rect x="64" y="144" width="96" height="22" rx="6" fill="#FEF1DF" stroke="#D96B08" strokeWidth="1" />
          <text x="112" y="159" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10" fontWeight="800" fill="#9A4204">SIMULATED</text>
          <rect x="168" y="144" width="144" height="22" rx="6" fill="#E3F2F6" />
          <text x="240" y="159" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10" fontWeight="700" fill="#0D5265">WHATSAPP-STYLE UI</text>
          <text x="64" y="194" fontFamily={FONT_DISPLAY} fontSize="20" fontWeight="800" fill="#0E1B24">Citizen Chat</text>
          <text x="64" y="218" fontFamily={FONT_SANS} fontSize="13" fill="#3E5260">Hinglish / Hindi / English Voice</text>
          <text x="64" y="238" fontFamily={FONT_SANS} fontSize="13" fill="#3E5260">Read-back &amp; tap/voice reply</text>
          <text x="64" y="260" fontFamily={FONT_MONO} fontSize="11" fontWeight="600" fill="#0D5265">Ramesh K. · Jaipur (Rural)</text>
        </g>

        {/* Human Point #2: Operator Console (Simulated) */}
        <g filter="url(#cardShadow)">
          <rect x="48" y="325" width="282" height="180" rx="16" fill="#FCF8F0" stroke="#D96B08" strokeWidth="2.5" strokeDasharray="8 6" />
          <rect x="64" y="340" width="132" height="22" rx="6" fill="#D96B08" />
          <text x="130" y="355" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10" fontWeight="800" fill="#FFFFFF">HUMAN POINT #2</text>
          <rect x="204" y="340" width="108" height="22" rx="6" fill="#FFFFFF" stroke="#3E5260" strokeWidth="1" strokeDasharray="4 3" />
          <text x="258" y="355" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10" fontWeight="700" fill="#3E5260">SIMULATED</text>
          <text x="64" y="392" fontFamily={FONT_DISPLAY} fontSize="20" fontWeight="800" fill="#0E1B24">Operator Console</text>
          <text x="64" y="416" fontFamily={FONT_SANS} fontSize="13" fill="#3E5260">• Verifies physical / OCR docs</text>
          <text x="64" y="438" fontFamily={FONT_SANS} fontSize="13" fill="#3E5260">• PII Masked: XXXX-XXXX-4471</text>
          <text x="64" y="460" fontFamily={FONT_SANS} fontSize="13" fontWeight="700" fill="#C83E1B">• Rule verdicts LOCKED (RBAC)</text>
          <rect x="64" y="472" width="248" height="22" rx="6" fill="#FEF1DF" />
          <text x="188" y="487" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10" fontWeight="700" fill="#9A4204">Syncs status to Citizen Phone</text>
        </g>

        {/* Human Point #3: e-Mitra / CSC Counter Escalation */}
        <g filter="url(#cardShadow)">
          <rect x="48" y="555" width="282" height="175" rx="16" fill="#FEF1DF" stroke="#D96B08" strokeWidth="2.5" />
          <rect x="64" y="570" width="132" height="22" rx="6" fill="#D96B08" />
          <text x="130" y="585" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10" fontWeight="800" fill="#FFFFFF">HUMAN POINT #3</text>
          <text x="64" y="620" fontFamily={FONT_DISPLAY} fontSize="19" fontWeight="800" fill="#9A4204">e-Mitra / CSC Counter</text>
          <text x="64" y="642" fontFamily={FONT_DISPLAY} fontSize="16" fontWeight="700" fill="#0E1B24">Escalation &amp; Offline Desk</text>
          <text x="64" y="668" fontFamily={FONT_SANS} fontSize="13" fill="#3E5260">• Undocumented SOURCE_CONFLICT</text>
          <text x="64" y="690" fontFamily={FONT_SANS} fontSize="13" fill="#3E5260">• Expired cert renewal handoff</text>
          <text x="64" y="712" fontFamily={FONT_MONO} fontSize="11" fontWeight="700" fill="#9A4204">Carries masked case + Clause IDs</text>
        </g>

        {/* ===================== CENTER: 5 BOUNDED AGENTS + ORCHESTRATOR ===================== */}
        {/* 1. Intake Agent */}
        <g filter="url(#cardShadow)">
          <rect x="390" y="130" width="315" height="140" rx="16" fill="#FFFFFF" stroke="#4338CA" strokeWidth="2.2" />
          <rect x="406" y="144" width="132" height="22" rx="6" fill="#EAE9FE" />
          <text x="472" y="159" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10" fontWeight="700" fill="#4338CA">✦ LLM · ASR / NLU</text>
          <rect x="546" y="144" width="142" height="22" rx="6" fill="#FEF1DF" />
          <text x="617" y="159" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10" fontWeight="700" fill="#9A4204">READ-BACK GUARD</text>
          <text x="406" y="194" fontFamily={FONT_DISPLAY} fontSize="20" fontWeight="800" fill="#0E1B24">1. Intake Agent</text>
          <text x="406" y="218" fontFamily={FONT_SANS} fontSize="13" fill="#3E5260">Extracts location, job, income, family</text>
          <text x="406" y="238" fontFamily={FONT_SANS} fontSize="13" fill="#3E5260">Triggers read-back when conf &lt; 0.85</text>
          <text x="406" y="258" fontFamily={FONT_MONO} fontSize="11" fontWeight="600" fill="#4338CA">Never guesses missing fields</text>
        </g>

        {/* 2. Discovery Agent */}
        <g filter="url(#cardShadow)">
          <rect x="765" y="130" width="340" height="140" rx="16" fill="#FFFFFF" stroke="#4338CA" strokeWidth="2.2" />
          <rect x="781" y="144" width="150" height="22" rx="6" fill="#E0F1F5" />
          <text x="856" y="159" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10" fontWeight="700" fill="#0D5265">HYBRID RETRIEVAL</text>
          <rect x="938" y="144" width="150" height="22" rx="6" fill="#EAE9FE" />
          <text x="1013" y="159" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10" fontWeight="700" fill="#4338CA">✦ LLM EXPLAIN ONLY</text>
          <text x="781" y="194" fontFamily={FONT_DISPLAY} fontSize="20" fontWeight="800" fill="#0E1B24">2. Discovery Agent</text>
          <text x="781" y="218" fontFamily={FONT_SANS} fontSize="13" fill="#3E5260">Queries pgvector + BM25 official corpus</text>
          <text x="781" y="238" fontFamily={FONT_SANS} fontSize="13" fill="#3E5260">LLM writes plain-language why / why-not</text>
          <text x="781" y="258" fontFamily={FONT_MONO} fontSize="11" fontWeight="600" fill="#0D5265">Must cite Clause ID + Effective Date</text>
        </g>

        {/* 3. Eligibility Verifier */}
        <g filter="url(#cardShadow)">
          <rect x="1165" y="130" width="325" height="140" rx="16" fill="#FFFFFF" stroke="#0D5265" strokeWidth="2.5" />
          <rect x="1181" y="144" width="154" height="22" rx="6" fill="#E0F1F5" />
          <text x="1258" y="159" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10" fontWeight="800" fill="#0D5265">⚙ JSONLOGIC · NO LLM</text>
          <rect x="1342" y="144" width="132" height="22" rx="6" fill="#E3F5EB" />
          <text x="1408" y="159" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10" fontWeight="700" fill="#116D3F">DETERMINISTIC</text>
          <text x="1181" y="194" fontFamily={FONT_DISPLAY} fontSize="20" fontWeight="800" fill="#073847">3. Eligibility Verifier</text>
          <text x="1181" y="218" fontFamily={FONT_SANS} fontSize="13" fill="#3E5260">Evaluates typed slots vs compiled rules</text>
          <text x="1181" y="238" fontFamily={FONT_SANS} fontSize="12.5" fill="#3E5260">Emits ELIGIBLE / NOT_MATCHED / NEEDS_INFO</text>
          <text x="1181" y="258" fontFamily={FONT_MONO} fontSize="10.2" fontWeight="700" fill="#C83E1B">Authority Ladder resolves or escalates ties</text>
        </g>

        {/* Human Point #1: Consent Gate */}
        <g filter="url(#cardShadow)">
          <rect x="390" y="330" width="290" height="140" rx="16" fill="#FEF1DF" stroke="#D96B08" strokeWidth="2.8" />
          <rect x="406" y="344" width="132" height="22" rx="6" fill="#D96B08" />
          <text x="472" y="359" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10" fontWeight="800" fill="#FFFFFF">HUMAN POINT #1</text>
          <rect x="545" y="344" width="120" height="22" rx="6" fill="#FFFFFF" stroke="#D96B08" strokeWidth="1" />
          <text x="605" y="359" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10" fontWeight="700" fill="#9A4204">HARD GATE</text>
          <text x="406" y="394" fontFamily={FONT_DISPLAY} fontSize="20" fontWeight="800" fill="#9A4204">Consent Gate</text>
          <text x="406" y="418" fontFamily={FONT_SANS} fontSize="13" fill="#0E1B24">Shows destination, payload &amp; action</text>
          <text x="406" y="438" fontFamily={FONT_SANS} fontSize="13" fill="#0E1B24">Issues signed token (CNS-9914-OK)</text>
          <text x="406" y="458" fontFamily={FONT_MONO} fontSize="11" fontWeight="700" fill="#C83E1B">Zero external submit without token</text>
        </g>

        {/* Centre Node: Orchestrator (LangGraph · No LLM) */}
        <g filter="url(#cardShadow)">
          <rect x="745" y="330" width="370" height="145" rx="18" fill="#073847" stroke="#0D5265" strokeWidth="3" />
          <rect x="765" y="346" width="178" height="24" rx="6" fill="#0D5265" stroke="#7DD3FC" strokeOpacity="0.4" />
          <text x="854" y="362" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11" fontWeight="800" fill="#FDE68A">⚙ NO LLM · STATE GRAPH</text>
          <rect x="952" y="346" width="144" height="24" rx="6" fill="#D96B08" />
          <text x="1024" y="362" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11" fontWeight="800" fill="#FFFFFF">CENTRE HUB</text>
          <text x="765" y="402" fontFamily={FONT_DISPLAY} fontSize="24" fontWeight="800" fill="#FFFFFF">Orchestrator (LangGraph)</text>
          <text x="765" y="428" fontFamily={FONT_SANS} fontSize="13.5" fill="#E0F1F5">Routes bounded agents &amp; enforces re-plan loops</text>
          <text x="765" y="452" fontFamily={FONT_MONO} fontSize="11.2" fill="#BAE6FD">Blocks LLM from submit or overriding rules</text>
        </g>

        {/* 4. Document Agent */}
        <g filter="url(#cardShadow)">
          <rect x="1175" y="315" width="315" height="130" rx="16" fill="#FFFFFF" stroke="#4338CA" strokeWidth="2.2" />
          <rect x="1191" y="328" width="150" height="22" rx="6" fill="#EAE9FE" />
          <text x="1266" y="343" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10" fontWeight="700" fill="#4338CA">✦ VISION / OCR · LLM</text>
          <rect x="1348" y="328" width="126" height="22" rx="6" fill="#E0F1F5" />
          <text x="1411" y="343" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10" fontWeight="700" fill="#0D5265">PRE-AUDIT</text>
          <text x="1191" y="376" fontFamily={FONT_DISPLAY} fontSize="19" fontWeight="800" fill="#0E1B24">4. Document Agent</text>
          <text x="1191" y="398" fontFamily={FONT_SANS} fontSize="13" fill="#3E5260">Expiry check, PDF compress (6.8→1.4 MB)</text>
          <text x="1191" y="418" fontFamily={FONT_SANS} fontSize="13" fill="#3E5260">OCR name diff &amp; untrusted-PDF isolation</text>
          <text x="1191" y="436" fontFamily={FONT_MONO} fontSize="10" fontWeight="600" fill="#4338CA">Device Upload fallback if DigiLocker fails</text>
        </g>

        {/* 5. Tracking Agent */}
        <g filter="url(#cardShadow)">
          <rect x="1175" y="470" width="315" height="128" rx="16" fill="#FFFFFF" stroke="#0D5265" strokeWidth="2.5" />
          <rect x="1191" y="483" width="196" height="22" rx="6" fill="#E0F1F5" />
          <text x="1289" y="498" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10" fontWeight="800" fill="#0D5265">⚙ ONLY SUBMITTER · NO LLM</text>
          <rect x="1394" y="483" width="80" height="22" rx="6" fill="#FEF1DF" />
          <text x="1434" y="498" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10" fontWeight="700" fill="#9A4204">TOKEN</text>
          <text x="1191" y="530" fontFamily={FONT_DISPLAY} fontSize="19" fontWeight="800" fill="#073847">5. Tracking Agent</text>
          <text x="1191" y="552" fontFamily={FONT_SANS} fontSize="13" fill="#3E5260">Submits only with valid CNS-* token</text>
          <text x="1191" y="572" fontFamily={FONT_SANS} fontSize="13" fill="#3E5260">503 retry with same idempotency key</text>
          <text x="1191" y="590" fontFamily={FONT_MONO} fontSize="10" fontWeight="600" fill="#116D3F">Logs receipt SYN-REF-2026-8841</text>
        </g>

        {/* ===================== RIGHT COLUMN: SIMULATED EXTERNAL SYSTEMS ===================== */}
        {/* Simulated DigiLocker */}
        <g filter="url(#cardShadow)">
          <rect x="1555" y="265" width="317" height="165" rx="16" fill="#FFFFFF" stroke="#3E5260" strokeWidth="2.5" strokeDasharray="8 6" />
          <rect x="1573" y="281" width="106" height="24" rx="6" fill="#FEF1DF" stroke="#D96B08" strokeWidth="1.2" />
          <text x="1626" y="297" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11" fontWeight="800" fill="#9A4204">SIMULATED</text>
          <rect x="1687" y="281" width="166" height="24" rx="6" fill="#F1F5F9" />
          <text x="1770" y="297" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10" fontWeight="700" fill="#3E5260">EXTERNAL WALLET</text>
          <text x="1573" y="335" fontFamily={FONT_DISPLAY} fontSize="21" fontWeight="800" fill="#0E1B24">Simulated DigiLocker</text>
          <text x="1573" y="360" fontFamily={FONT_SANS} fontSize="13" fill="#3E5260">• Masked Aadhaar &amp; Ration Card e-KYC</text>
          <text x="1573" y="382" fontFamily={FONT_SANS} fontSize="13" fill="#3E5260">• Fault-injectable outage toggle</text>
          <text x="1573" y="408" fontFamily={FONT_MONO} fontSize="11" fontWeight="700" fill="#D96B08">Fail → Device Upload + OCR fallback</text>
        </g>

        {/* Simulated GovPortal */}
        <g filter="url(#cardShadow)">
          <rect x="1555" y="455" width="317" height="165" rx="16" fill="#FFFFFF" stroke="#0D5265" strokeWidth="2.5" strokeDasharray="8 6" />
          <rect x="1573" y="471" width="106" height="24" rx="6" fill="#FEF1DF" stroke="#D96B08" strokeWidth="1.2" />
          <text x="1626" y="487" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11" fontWeight="800" fill="#9A4204">SIMULATED</text>
          <rect x="1687" y="471" width="166" height="24" rx="6" fill="#E3F2F6" />
          <text x="1770" y="487" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10" fontWeight="700" fill="#0D5265">PORTAL GATEWAY</text>
          <text x="1573" y="525" fontFamily={FONT_DISPLAY} fontSize="21" fontWeight="800" fill="#073847">Simulated GovPortal</text>
          <text x="1573" y="550" fontFamily={FONT_SANS} fontSize="13" fill="#3E5260">• Scripted HTTP 503 timeout simulation</text>
          <text x="1573" y="572" fontFamily={FONT_SANS} fontSize="13" fill="#3E5260">• Enforces idempotency key dedupe</text>
          <text x="1573" y="598" fontFamily={FONT_MONO} fontSize="11" fontWeight="700" fill="#116D3F">Returns synthetic receipt SYN-REF-*</text>
        </g>

        {/* Official Corpus */}
        <g filter="url(#cardShadow)">
          <rect x="1555" y="642" width="317" height="125" rx="16" fill="#FCF8F0" stroke="#0D5265" strokeWidth="2" />
          <rect x="1573" y="656" width="160" height="22" rx="6" fill="#0D5265" />
          <text x="1653" y="671" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10" fontWeight="800" fill="#FFFFFF">OFFICIAL CORPUS</text>
          <text x="1573" y="704" fontFamily={FONT_DISPLAY} fontSize="18" fontWeight="800" fill="#073847">Authorised Policy Store</text>
          <text x="1573" y="728" fontFamily={FONT_SANS} fontSize="13" fill="#3E5260">1. Gazette (Rank 1) &gt; 2. Dept Circular</text>
          <text x="1573" y="749" fontFamily={FONT_SANS} fontSize="13" fill="#3E5260">&gt; 3. Citizen Brochure (Rank 3)</text>
        </g>

        {/* ===================== LOWER CORE: DATA, RULES, RETRIEVER, AUDIT ===================== */}
        {/* Shared Case Record (Postgres) */}
        <g filter="url(#cardShadow)">
          <rect x="390" y="632" width="255" height="135" rx="16" fill="#FFFFFF" stroke="#0D5265" strokeWidth="2" />
          <rect x="406" y="646" width="124" height="20" rx="6" fill="#E0F1F5" />
          <text x="468" y="660" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10" fontWeight="700" fill="#0D5265">POSTGRES STATE</text>
          <text x="406" y="692" fontFamily={FONT_DISPLAY} fontSize="18" fontWeight="800" fill="#073847">Shared Case Record</text>
          <text x="406" y="715" fontFamily={FONT_SANS} fontSize="13" fill="#3E5260">Typed slots, masked PII,</text>
          <text x="406" y="734" fontFamily={FONT_SANS} fontSize="13" fill="#3E5260">doc pre-audit flags &amp; status</text>
          <text x="406" y="754" fontFamily={FONT_MONO} fontSize="10" fontWeight="600" fill="#0D5265">Single source of truth</text>
        </g>

        {/* Rules Engine (Compiled JSONLogic) */}
        <g filter="url(#cardShadow)">
          <rect x="670" y="632" width="255" height="135" rx="16" fill="#FFFFFF" stroke="#0D5265" strokeWidth="2.2" />
          <rect x="686" y="646" width="134" height="20" rx="6" fill="#E0F1F5" />
          <text x="753" y="660" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10" fontWeight="800" fill="#0D5265">⚙ COMPILED ORACLE</text>
          <text x="686" y="692" fontFamily={FONT_DISPLAY} fontSize="18" fontWeight="800" fill="#073847">Rules Engine</text>
          <text x="686" y="715" fontFamily={FONT_SANS} fontSize="13" fill="#3E5260">Compiled JSONLogic clauses</text>
          <text x="686" y="734" fontFamily={FONT_SANS} fontSize="13" fill="#3E5260">+ Authority Ladder check</text>
          <text x="686" y="754" fontFamily={FONT_MONO} fontSize="10" fontWeight="600" fill="#0D5265">Zero LLM in decision path</text>
        </g>

        {/* Hybrid Retriever (pgvector + BM25) */}
        <g filter="url(#cardShadow)">
          <rect x="950" y="632" width="255" height="135" rx="16" fill="#FFFFFF" stroke="#0D5265" strokeWidth="2" />
          <rect x="966" y="646" width="136" height="20" rx="6" fill="#E0F1F5" />
          <text x="1034" y="660" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10" fontWeight="700" fill="#0D5265">PGVECTOR + BM25</text>
          <text x="966" y="692" fontFamily={FONT_DISPLAY} fontSize="18" fontWeight="800" fill="#073847">Hybrid Retriever</text>
          <text x="966" y="715" fontFamily={FONT_SANS} fontSize="13" fill="#3E5260">Dense + lexical clause fetch</text>
          <text x="966" y="734" fontFamily={FONT_SANS} fontSize="13" fill="#3E5260">with effective-date metadata</text>
          <text x="966" y="754" fontFamily={FONT_MONO} fontSize="10" fontWeight="600" fill="#0D5265">Flags stale / conflicting docs</text>
        </g>

        {/* Audit Log (SHA-256 Hash-Chained) */}
        <g filter="url(#cardShadow)">
          <rect x="1230" y="632" width="260" height="135" rx="16" fill="#FFFFFF" stroke="#116D3F" strokeWidth="2.5" />
          <rect x="1246" y="646" width="138" height="20" rx="6" fill="#E3F5EB" />
          <text x="1315" y="660" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10" fontWeight="800" fill="#116D3F">SHA-256 CHAINED</text>
          <text x="1246" y="692" fontFamily={FONT_DISPLAY} fontSize="18" fontWeight="800" fill="#116D3F">Audit Log</text>
          <text x="1246" y="715" fontFamily={FONT_SANS} fontSize="13" fill="#3E5260">Append-only payloadHash +</text>
          <text x="1246" y="734" fontFamily={FONT_SANS} fontSize="13" fill="#3E5260">prevHash across all agents</text>
          <text x="1246" y="754" fontFamily={FONT_MONO} fontSize="10" fontWeight="700" fill="#116D3F">Detects any silent override</text>
        </g>

        {/* ===================== BOTTOM: OFFLINE RULE-AUTHORING STRIP ===================== */}
        <g filter="url(#cardShadow)">
          <rect x="48" y="836" width="1824" height="176" rx="18" fill="#FCF8F0" stroke="#0D5265" strokeWidth="2" />
          <rect x="74" y="852" width="584" height="26" rx="8" fill="#073847" />
          <text x="366" y="869" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10.8" fontWeight="800" fill="#FDE68A">
            OFFLINE RULE-AUTHORING PIPELINE (OUT-OF-BAND · NEVER RUNS AT CITIZEN RUNTIME)
          </text>
          <text x="676" y="869" fontFamily={FONT_SANS} fontSize="13" fontWeight="600" fill="#3E5260">
            How official policy notifications become deterministic JSONLogic rules before serving citizens
          </text>

          {/* Step 1 */}
          <rect x="74" y="894" width="380" height="96" rx="14" fill="#FFFFFF" stroke="#0D5265" strokeWidth="1.8" />
          <rect x="92" y="908" width="118" height="20" rx="5" fill="#E3F2F6" />
          <text x="151" y="922" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10" fontWeight="700" fill="#0D5265">STEP 1 · SOURCE</text>
          <text x="92" y="950" fontFamily={FONT_DISPLAY} fontSize="18" fontWeight="800" fill="#0E1B24">Official Gazette / Circular</text>
          <text x="92" y="972" fontFamily={FONT_SANS} fontSize="13" fill="#3E5260">Ingest signed PDF, rank (1–3) &amp; effective date</text>

          {/* Arrow 1->2 */}
          <line x1="456" y1="942" x2="518" y2="942" stroke="#4338CA" strokeWidth="3" markerEnd="url(#arrowIndigo)" />

          {/* Step 2 */}
          <rect x="526" y="894" width="380" height="96" rx="14" fill="#FFFFFF" stroke="#4338CA" strokeWidth="2" />
          <rect x="544" y="908" width="128" height="20" rx="5" fill="#EAE9FE" />
          <text x="608" y="922" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10" fontWeight="700" fill="#4338CA">STEP 2 · ✦ LLM</text>
          <text x="544" y="950" fontFamily={FONT_DISPLAY} fontSize="18" fontWeight="800" fill="#0E1B24">LLM Drafts Rule</text>
          <text x="544" y="972" fontFamily={FONT_SANS} fontSize="13" fill="#3E5260">Extracts candidate thresholds, caps &amp; clause IDs</text>

          {/* Arrow 2->3 */}
          <line x1="908" y1="942" x2="970" y2="942" stroke="#D96B08" strokeWidth="3" markerEnd="url(#arrowSaffron)" />

          {/* Step 3 */}
          <rect x="978" y="894" width="380" height="96" rx="14" fill="#FEF1DF" stroke="#D96B08" strokeWidth="2.2" />
          <rect x="996" y="908" width="150" height="20" rx="5" fill="#D96B08" />
          <text x="1071" y="922" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10" fontWeight="800" fill="#FFFFFF">STEP 3 · HUMAN</text>
          <text x="996" y="950" fontFamily={FONT_DISPLAY} fontSize="18" fontWeight="800" fill="#9A4204">Human Legal Review</text>
          <text x="996" y="972" fontFamily={FONT_SANS} fontSize="13" fill="#0E1B24">Policy reviewer signs off edge cases &amp; precedence</text>

          {/* Arrow 3->4 */}
          <line x1="1360" y1="942" x2="1422" y2="942" stroke="#0D5265" strokeWidth="3" markerEnd="url(#arrowTeal)" />

          {/* Step 4 */}
          <rect x="1430" y="894" width="416" height="96" rx="14" fill="#073847" stroke="#0D5265" strokeWidth="2" />
          <rect x="1448" y="908" width="174" height="20" rx="5" fill="#116D3F" />
          <text x="1535" y="922" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10" fontWeight="800" fill="#FFFFFF">STEP 4 · ⚙ DEPLOYED</text>
          <text x="1448" y="950" fontFamily={FONT_DISPLAY} fontSize="18" fontWeight="800" fill="#FFFFFF">Approved Rules Compile to JSONLogic</text>
          <text x="1448" y="972" fontFamily={FONT_SANS} fontSize="13" fill="#BAE6FD">Versioned &amp; locked in Rules Engine oracle</text>
        </g>
      </svg>
    </div>
  );
};

export default ArchitectureSvg;
