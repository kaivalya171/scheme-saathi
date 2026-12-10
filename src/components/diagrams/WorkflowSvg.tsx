import React from 'react';
import { PrototypeRibbon } from '../ui/PrototypeRibbon';

const FONT_DISPLAY = '"Plus Jakarta Sans", "Noto Sans Devanagari", Inter, sans-serif';
const FONT_SANS = 'Inter, "Noto Sans Devanagari", system-ui, sans-serif';
const FONT_MONO = '"JetBrains Mono", monospace';

export const WorkflowSvg: React.FC = () => {
  return (
    <div className="w-[1920px] h-[1080px] bg-canvas text-ink flex flex-col overflow-hidden select-none">
      <PrototypeRibbon rightTag="S05 · Agentic Workflow & Re-Plan Loop" />

      <svg
        viewBox="0 0 1920 1044"
        width="1920"
        height="1044"
        className="w-full flex-1 block"
        role="img"
        aria-label="Scheme Saathi Farmer Persona Agentic Workflow and Re-Plan Loop"
      >
        <defs>
          <pattern id="wfGrid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#0D5265" strokeWidth="0.7" strokeOpacity="0.06" />
          </pattern>

          <linearGradient id="heroLoopGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D96B08" />
            <stop offset="100%" stopColor="#C83E1B" />
          </linearGradient>

          <filter id="wfShadow" x="-4%" y="-4%" width="108%" height="112%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#073847" floodOpacity="0.10" />
          </filter>

          <marker id="wfArrowTeal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#0D5265" />
          </marker>
          <marker id="wfArrowSaffron" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#D96B08" />
          </marker>
          <marker id="wfArrowCoral" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
            <path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#C83E1B" />
          </marker>
          <marker id="wfArrowGreen" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#116D3F" />
          </marker>
        </defs>

        {/* Canvas Base */}
        <rect width="1920" height="1044" fill="#F6F2EA" />
        <rect width="1920" height="1044" fill="url(#wfGrid)" />

        {/* ===================== HEADER & COMPACT LEGEND (y: 16..96) ===================== */}
        <text x="48" y="52" fontFamily={FONT_DISPLAY} fontSize="33" fontWeight="800" fill="#073847">
          Farmer Persona Agentic Loop — Verify &amp; Re-Plan Recovery
        </text>
        <text x="48" y="80" fontFamily={FONT_SANS} fontSize="15.5" fontWeight="500" fill="#3E5260">
          Persona: Ramesh K. (Jaipur, Rural) · Observe → Plan → Act → Verify → Re-Plan Loop → Consent Gate → Idempotent Submit → Handoff
        </text>

        <g filter="url(#wfShadow)">
          <rect x="1125" y="18" width="747" height="68" rx="14" fill="#FFFFFF" stroke="#DED5C7" strokeWidth="1.5" />
          <rect x="1144" y="34" width="22" height="22" rx="5" fill="#EAE9FE" stroke="#4338CA" strokeWidth="2" />
          <text x="1174" y="50" fontFamily={FONT_SANS} fontSize="13" fontWeight="700" fill="#0E1B24">LLM Step</text>

          <rect x="1256" y="34" width="22" height="22" rx="5" fill="#E0F1F5" stroke="#0D5265" strokeWidth="2" />
          <text x="1286" y="50" fontFamily={FONT_SANS} fontSize="13" fontWeight="700" fill="#0E1B24">Deterministic Rule</text>

          <rect x="1426" y="34" width="22" height="22" rx="5" fill="#FEF1DF" stroke="#D96B08" strokeWidth="2.2" />
          <text x="1456" y="50" fontFamily={FONT_SANS} fontSize="13" fontWeight="700" fill="#9A4204">Human / Re-Plan</text>

          <polygon points="1596,32 1612,45 1596,58 1580,45" fill="#FEF1DF" stroke="#C83E1B" strokeWidth="2" />
          <text x="1622" y="50" fontFamily={FONT_SANS} fontSize="13" fontWeight="700" fill="#0E1B24">Decision</text>

          <line x1="1700" y1="45" x2="1736" y2="45" stroke="#C83E1B" strokeWidth="4" />
          <text x="1744" y="50" fontFamily={FONT_SANS} fontSize="13" fontWeight="700" fill="#C83E1B">Re-Plan Loop</text>
        </g>

        {/* ===================== TOP SPINE ARROWS ===================== */}
        <line x1="358" y1="185" x2="430" y2="185" stroke="#0D5265" strokeWidth="3" markerEnd="url(#wfArrowTeal)" />
        <line x1="745" y1="185" x2="817" y2="185" stroke="#0D5265" strokeWidth="3" markerEnd="url(#wfArrowTeal)" />
        <line x1="1132" y1="185" x2="1204" y2="185" stroke="#0D5265" strokeWidth="3" markerEnd="url(#wfArrowTeal)" />
        <line x1="1539" y1="185" x2="1603" y2="185" stroke="#0D5265" strokeWidth="3" markerEnd="url(#wfArrowTeal)" />

        {/* Express YES route down right margin (x=1858) to Consent Gate (y=712) */}
        <path
          d="M 1796 185 L 1858 185 L 1858 712 L 682 712 L 682 741"
          fill="none"
          stroke="#116D3F"
          strokeWidth="3"
          markerEnd="url(#wfArrowGreen)"
        />
        <rect x="1802" y="152" width="46" height="22" rx="6" fill="#E3F5EB" stroke="#116D3F" strokeWidth="1.2" />
        <text x="1825" y="167" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11" fontWeight="800" fill="#116D3F">YES</text>
        <rect x="1094" y="698" width="292" height="26" rx="8" fill="#E3F5EB" stroke="#116D3F" strokeWidth="1.4" />
        <text x="1240" y="715" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11" fontWeight="700" fill="#116D3F">
          All Verified → Proceed to Consent Gate
        </text>

        {/* Verify / All Verified NO -> Triggers into the 3 Re-Plan Branches */}
        <path d="M 1700 239 L 1700 264 L 333 264 L 333 336" fill="none" stroke="#C83E1B" strokeWidth="2.8" markerEnd="url(#wfArrowCoral)" />
        <path d="M 943 264 L 943 336" fill="none" stroke="#C83E1B" strokeWidth="2.8" markerEnd="url(#wfArrowCoral)" />
        <path d="M 1543 264 L 1543 336" fill="none" stroke="#C83E1B" strokeWidth="2.8" markerEnd="url(#wfArrowCoral)" />
        <rect x="1635" y="238" width="130" height="22" rx="6" fill="#FDECE7" stroke="#C83E1B" strokeWidth="1.2" />
        <text x="1700" y="253" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10.5" fontWeight="800" fill="#C83E1B">NO / FAULT DETECTED</text>

        {/* ===================== TOP SPINE NODES (1..4 + DIAMOND) ===================== */}
        {/* 1. Observe (Voice Hinglish) */}
        <g filter="url(#wfShadow)">
          <rect x="48" y="126" width="310" height="118" rx="16" fill="#FFFFFF" stroke="#4338CA" strokeWidth="2.4" />
          <rect x="64" y="139" width="144" height="20" rx="5" fill="#EAE9FE" />
          <text x="136" y="153" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10" fontWeight="700" fill="#4338CA">1 · OBSERVE (✦ LLM)</text>
          <text x="64" y="182" fontFamily={FONT_DISPLAY} fontSize="19" fontWeight="800" fill="#0E1B24">Voice Hinglish Intake</text>
          <text x="64" y="204" fontFamily={FONT_SANS} fontSize="12.5" fill="#3E5260">&ldquo;Jaipur kisan, beti college ja rahi hai...&rdquo;</text>
          <text x="64" y="226" fontFamily={FONT_MONO} fontSize="10.5" fontWeight="700" fill="#9A4204">Read-back confirms ₹1,20,000 (syn)</text>
        </g>

        {/* 2. Plan (Orchestrator) */}
        <g filter="url(#wfShadow)">
          <rect x="435" y="126" width="310" height="118" rx="16" fill="#073847" stroke="#0D5265" strokeWidth="2.5" />
          <rect x="451" y="139" width="166" height="20" rx="5" fill="#0D5265" />
          <text x="534" y="153" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10" fontWeight="800" fill="#FDE68A">2 · PLAN (⚙ NO LLM)</text>
          <text x="451" y="182" fontFamily={FONT_DISPLAY} fontSize="19" fontWeight="800" fill="#FFFFFF">Orchestrator (LangGraph)</text>
          <text x="451" y="204" fontFamily={FONT_SANS} fontSize="12.5" fill="#E0F1F5">Updates case state &amp; schedules next tool</text>
          <text x="451" y="226" fontFamily={FONT_MONO} fontSize="10.5" fontWeight="700" fill="#BAE6FD">Re-plans on missing slots or expired docs</text>
        </g>

        {/* 3. Select & Act */}
        <g filter="url(#wfShadow)">
          <rect x="822" y="126" width="310" height="118" rx="16" fill="#FFFFFF" stroke="#0D5265" strokeWidth="2.2" />
          <rect x="838" y="139" width="144" height="20" rx="5" fill="#E0F1F5" />
          <text x="910" y="153" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10" fontWeight="700" fill="#0D5265">3 · SELECT &amp; ACT</text>
          <text x="838" y="182" fontFamily={FONT_DISPLAY} fontSize="19" fontWeight="800" fill="#0E1B24">Retrieve &amp; Fetch Docs</text>
          <text x="838" y="204" fontFamily={FONT_SANS} fontSize="12.5" fill="#3E5260">Hybrid RAG (Circular #41 + Brochure #09)</text>
          <text x="838" y="226" fontFamily={FONT_MONO} fontSize="10.5" fontWeight="600" fill="#4338CA">DigiLocker / Device Upload + OCR</text>
        </g>

        {/* 4. Verify (Rules & Pre-Audit) */}
        <g filter="url(#wfShadow)">
          <rect x="1209" y="126" width="330" height="118" rx="16" fill="#FFFFFF" stroke="#0D5265" strokeWidth="2.5" />
          <rect x="1225" y="139" width="186" height="20" rx="5" fill="#E0F1F5" />
          <text x="1318" y="153" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10" fontWeight="800" fill="#0D5265">4 · VERIFY (⚙ JSONLOGIC)</text>
          <text x="1225" y="182" fontFamily={FONT_DISPLAY} fontSize="19" fontWeight="800" fill="#073847">Rules &amp; Doc Pre-Audit</text>
          <text x="1225" y="204" fontFamily={FONT_SANS} fontSize="12.5" fill="#3E5260">Runs JSONLogic + Authority Ladder</text>
          <text x="1225" y="226" fontFamily={FONT_MONO} fontSize="10.5" fontWeight="700" fill="#C83E1B">Detects expiry, 6.8 MB PDF &amp; conflicts</text>
        </g>

        {/* Decision Diamond: All Verified? */}
        <g filter="url(#wfShadow)">
          <polygon points="1700,130 1796,185 1700,240 1604,185" fill="#FEF1DF" stroke="#D96B08" strokeWidth="2.5" />
          <text x="1700" y="181" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="14" fontWeight="800" fill="#9A4204">All</text>
          <text x="1700" y="199" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="14" fontWeight="800" fill="#9A4204">Verified?</text>
        </g>

        {/* ===================== HERO RE-PLAN LOOP HALO & BANNER (y: 268..690) ===================== */}
        {/* Soft Saffron Backdrop Container framing the Hero Loop */}
        <rect x="28" y="284" width="1810" height="398" rx="24" fill="#FEF1DF" fillOpacity="0.45" stroke="#D96B08" strokeWidth="2" strokeDasharray="10 6" />

        {/* Hero Pill Banner */}
        <g filter="url(#wfShadow)">
          <rect x="688" y="272" width="600" height="44" rx="22" fill="url(#heroLoopGrad)" />
          <text x="988" y="299" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="17" fontWeight="800" fill="#FFFFFF" letterSpacing="0.4">
            ★ HERO RE-PLAN LOOP — RECOVER FROM REAL FAILURES
          </text>
        </g>

        {/* Prominent Curved Re-Plan Return Ribbon from all 3 branches back up through x=638 -> Plan (x=638, y=248) */}
        <path d="M 333 616 L 333 652 L 638 652" fill="none" stroke="#C83E1B" strokeWidth="4.5" />
        <path d="M 943 616 L 943 652 L 638 652" fill="none" stroke="#C83E1B" strokeWidth="4.5" />
        <path d="M 1543 616 L 1543 652 L 638 652" fill="none" stroke="#C83E1B" strokeWidth="4.5" />
        <path d="M 638 652 L 638 250" fill="none" stroke="url(#heroLoopGrad)" strokeWidth="5.5" markerEnd="url(#wfArrowCoral)" />
        <rect x="735" y="638" width="445" height="28" rx="14" fill="#C83E1B" />
        <text x="957" y="656" textAnchor="middle" fontFamily={FONT_MONO} fontSize="12" fontWeight="800" fill="#FFFFFF">
          RE-PLAN RETURN LOOP → UPDATE STATE &amp; RE-EVALUATE PLAN
        </text>

        {/* -------- BRANCH A (CONFLICT) -------- */}
        <g filter="url(#wfShadow)">
          <rect x="48" y="340" width="570" height="276" rx="18" fill="#FFFFFF" stroke="#C83E1B" strokeWidth="2.5" />
          <rect x="66" y="354" width="290" height="24" rx="7" fill="#C83E1B" />
          <text x="211" y="370" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11" fontWeight="800" fill="#FFFFFF">BRANCH A · SOURCE CONFLICT</text>
          <rect x="368" y="354" width="234" height="24" rx="7" fill="#FDECE7" />
          <text x="485" y="370" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10.5" fontWeight="700" fill="#C83E1B">KISAN SUPPORT + GRAM HOSTEL</text>

          <rect x="66" y="390" width="534" height="54" rx="10" fill="#FCF8F0" stroke="#DED5C7" strokeWidth="1.2" />
          <text x="80" y="412" fontFamily={FONT_SANS} fontSize="13" fontWeight="700" fill="#0E1B24">
            Stale Brochure (12 Apr 2024 · ₹1,50,000) vs Circular #41 (15 Jun 2025 · ₹1,00,000)
          </text>
          <text x="80" y="432" fontFamily={FONT_MONO} fontSize="11" fill="#3E5260">
            Authority Ladder: Rank 1 Gazette &gt; Rank 2 Dept. Circular &gt; Rank 3 Brochure
          </text>

          {/* Decision Diamond: Precedence Documented? */}
          <polygon points="184,462 296,528 184,594 72,528" fill="#FEF1DF" stroke="#D96B08" strokeWidth="2.2" />
          <text x="184" y="523" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="13" fontWeight="800" fill="#9A4204">Precedence</text>
          <text x="184" y="541" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="13" fontWeight="800" fill="#9A4204">Documented?</text>

          <line x1="296" y1="504" x2="342" y2="504" stroke="#0D5265" strokeWidth="2.2" markerEnd="url(#wfArrowTeal)" />
          <rect x="346" y="468" width="254" height="62" rx="10" fill="#E0F1F5" stroke="#0D5265" strokeWidth="1.5" />
          <text x="360" y="489" fontFamily={FONT_MONO} fontSize="10.5" fontWeight="800" fill="#0D5265">YES (Rank 2 &gt; Rank 3)</text>
          <text x="360" y="508" fontFamily={FONT_SANS} fontSize="12" fontWeight="600" fill="#0E1B24">Circular #41 controls → Kisan Support:</text>
          <text x="360" y="523" fontFamily={FONT_MONO} fontSize="10.5" fontWeight="700" fill="#3E5260">NOT_CURRENTLY_MATCHED (DEMO-KS-2.1)</text>

          <line x1="296" y1="560" x2="342" y2="560" stroke="#D96B08" strokeWidth="2.2" markerEnd="url(#wfArrowSaffron)" />
          <rect x="346" y="538" width="254" height="64" rx="10" fill="#FEF1DF" stroke="#D96B08" strokeWidth="2" />
          <text x="360" y="558" fontFamily={FONT_MONO} fontSize="10.5" fontWeight="800" fill="#9A4204">NO (TIE → HUMAN POINT #3)</text>
          <text x="360" y="576" fontFamily={FONT_SANS} fontSize="12" fontWeight="600" fill="#0E1B24">Block auto-verdict → Escalate Gramin</text>
          <text x="360" y="592" fontFamily={FONT_SANS} fontSize="12" fontWeight="600" fill="#9A4204">Hostel to e-Mitra / District Officer</text>
        </g>

        {/* -------- BRANCH B (MISSING FIELD) -------- */}
        <g filter="url(#wfShadow)">
          <rect x="658" y="340" width="570" height="276" rx="18" fill="#FFFFFF" stroke="#D96B08" strokeWidth="2.5" />
          <rect x="676" y="354" width="286" height="24" rx="7" fill="#D96B08" />
          <text x="819" y="370" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11" fontWeight="800" fill="#FFFFFF">BRANCH B · MISSING FIELD</text>
          <rect x="974" y="354" width="236" height="24" rx="7" fill="#FEF1DF" />
          <text x="1092" y="370" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10.5" fontWeight="700" fill="#9A4204">NEEDS_INFO · KRISHI SINCHAI</text>

          <rect x="676" y="390" width="534" height="54" rx="10" fill="#FCF8F0" stroke="#DED5C7" strokeWidth="1.2" />
          <text x="690" y="412" fontFamily={FONT_SANS} fontSize="13" fontWeight="700" fill="#0E1B24">
            Krishi Sinchai Input Aid (DEMO) requires cultivable land area ≤ 2.0 hectares
          </text>
          <text x="690" y="432" fontFamily={FONT_MONO} fontSize="11" fill="#3E5260">
            Clause DEMO-KI-3.2 · Missing Khatauni / Jamabandi slot in Shared Case Record
          </text>

          {/* Decision Diamond: Khatauni Present? */}
          <polygon points="794,462 906,528 794,594 682,528" fill="#FEF1DF" stroke="#D96B08" strokeWidth="2.2" />
          <text x="794" y="523" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="13" fontWeight="800" fill="#9A4204">Khatauni</text>
          <text x="794" y="541" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="13" fontWeight="800" fill="#9A4204">Present?</text>

          <line x1="906" y1="504" x2="952" y2="504" stroke="#D96B08" strokeWidth="2.2" markerEnd="url(#wfArrowSaffron)" />
          <rect x="956" y="468" width="254" height="62" rx="10" fill="#FEF1DF" stroke="#D96B08" strokeWidth="1.8" />
          <text x="970" y="489" fontFamily={FONT_MONO} fontSize="10.5" fontWeight="800" fill="#9A4204">NO (NEEDS_INFO)</text>
          <text x="970" y="508" fontFamily={FONT_SANS} fontSize="12" fontWeight="600" fill="#0E1B24">Loop back to Intake Agent for 1-turn</text>
          <text x="970" y="523" fontFamily={FONT_SANS} fontSize="12" fontWeight="600" fill="#3E5260">Hinglish clarification (never guess!)</text>

          <line x1="906" y1="560" x2="952" y2="560" stroke="#116D3F" strokeWidth="2.2" markerEnd="url(#wfArrowGreen)" />
          <rect x="956" y="538" width="254" height="64" rx="10" fill="#E3F5EB" stroke="#116D3F" strokeWidth="1.5" />
          <text x="970" y="558" fontFamily={FONT_MONO} fontSize="10.5" fontWeight="800" fill="#116D3F">CAPTURED (≤ 2.0 HA)</text>
          <text x="970" y="576" fontFamily={FONT_SANS} fontSize="12" fontWeight="600" fill="#0E1B24">Write typed slot → Re-run JSONLogic</text>
          <text x="970" y="592" fontFamily={FONT_MONO} fontSize="10.5" fill="#116D3F">Deterministic re-evaluation</text>
        </g>

        {/* -------- BRANCH C (EXPIRED CERT) -------- */}
        <g filter="url(#wfShadow)">
          <rect x="1268" y="340" width="550" height="276" rx="18" fill="#FFFFFF" stroke="#D96B08" strokeWidth="2.5" />
          <rect x="1286" y="354" width="286" height="24" rx="7" fill="#D96B08" />
          <text x="1429" y="370" textAnchor="middle" fontFamily={FONT_MONO} fontSize="11" fontWeight="800" fill="#FFFFFF">BRANCH C · EXPIRED CERT</text>
          <rect x="1584" y="354" width="216" height="24" rx="7" fill="#FEF1DF" />
          <text x="1692" y="370" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10.5" fontWeight="700" fill="#9A4204">DOC PRE-AUDIT RE-PLAN</text>

          <rect x="1286" y="390" width="514" height="54" rx="10" fill="#FCF8F0" stroke="#DED5C7" strokeWidth="1.2" />
          <text x="1300" y="412" fontFamily={FONT_SANS} fontSize="13" fontWeight="700" fill="#0E1B24">
            Income Cert expired 31 Mar 2025 (syn) + 6.8 MB College Receipt PDF
          </text>
          <text x="1300" y="432" fontFamily={FONT_MONO} fontSize="11" fill="#3E5260">
            Document Agent flags expired validity &amp; portal 2 MB upload limit
          </text>

          {/* Decision Diamond: Docs Valid & < Cap? */}
          <polygon points="1400,462 1508,528 1400,594 1292,528" fill="#FEF1DF" stroke="#D96B08" strokeWidth="2.2" />
          <text x="1400" y="523" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="12.5" fontWeight="800" fill="#9A4204">Valid &amp;</text>
          <text x="1400" y="541" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="12.5" fontWeight="800" fill="#9A4204">&lt; Size Cap?</text>

          <line x1="1508" y1="504" x2="1548" y2="504" stroke="#D96B08" strokeWidth="2.2" markerEnd="url(#wfArrowSaffron)" />
          <rect x="1552" y="468" width="248" height="62" rx="10" fill="#FEF1DF" stroke="#D96B08" strokeWidth="2" />
          <text x="1564" y="489" fontFamily={FONT_MONO} fontSize="10.5" fontWeight="800" fill="#9A4204">EXPIRED CERT</text>
          <text x="1564" y="508" fontFamily={FONT_SANS} fontSize="12" fontWeight="700" fill="#0E1B24">Insert &ldquo;Renew at e-Mitra&rdquo; Step #1</text>
          <text x="1564" y="523" fontFamily={FONT_SANS} fontSize="11.5" fill="#3E5260">&amp; reorder citizen checklist</text>

          <line x1="1508" y1="560" x2="1548" y2="560" stroke="#0D5265" strokeWidth="2.2" markerEnd="url(#wfArrowTeal)" />
          <rect x="1552" y="538" width="248" height="64" rx="10" fill="#E0F1F5" stroke="#0D5265" strokeWidth="1.5" />
          <text x="1564" y="558" fontFamily={FONT_MONO} fontSize="10.5" fontWeight="800" fill="#0D5265">OVERSIZE (6.8 MB)</text>
          <text x="1564" y="576" fontFamily={FONT_SANS} fontSize="12" fontWeight="600" fill="#0E1B24">Auto-compress → 1.4 MB (300 DPI)</text>
          <text x="1564" y="592" fontFamily={FONT_MONO} fontSize="10.5" fill="#116D3F">Legibility OCR verified (0.94)</text>
        </g>

        {/* ===================== BOTTOM PIPELINE & INFRA FALLBACKS (y: 746..1014) ===================== */}
        {/* Connectors across bottom stage */}
        <line x1="454" y1="880" x2="480" y2="880" stroke="#0D5265" strokeWidth="2.8" markerEnd="url(#wfArrowTeal)" />
        <line x1="880" y1="880" x2="908" y2="880" stroke="#D96B08" strokeWidth="3" markerEnd="url(#wfArrowSaffron)" />
        <line x1="1390" y1="880" x2="1418" y2="880" stroke="#116D3F" strokeWidth="3" markerEnd="url(#wfArrowGreen)" />

        {/* 1. Infrastructure Fallback: DigiLocker */}
        <g filter="url(#wfShadow)">
          <rect x="48" y="746" width="406" height="268" rx="18" fill="#FFFFFF" stroke="#3E5260" strokeWidth="2.2" strokeDasharray="8 5" />
          <rect x="66" y="762" width="212" height="22" rx="6" fill="#F1F5F9" />
          <text x="172" y="777" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10.5" fontWeight="800" fill="#3E5260">INFRA FALLBACK · DIGILOCKER</text>
          <rect x="286" y="762" width="148" height="22" rx="6" fill="#FEF1DF" />
          <text x="360" y="777" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10" fontWeight="800" fill="#9A4204">SIMULATED</text>

          <polygon points="150,806 238,858 150,910 62,858" fill="#FCF8F0" stroke="#3E5260" strokeWidth="2" />
          <text x="150" y="854" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="12.5" fontWeight="800" fill="#0E1B24">DigiLocker</text>
          <text x="150" y="871" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="12.5" fontWeight="800" fill="#0E1B24">Reachable?</text>

          <rect x="252" y="806" width="184" height="50" rx="10" fill="#E3F5EB" stroke="#116D3F" strokeWidth="1.4" />
          <text x="264" y="826" fontFamily={FONT_MONO} fontSize="10" fontWeight="800" fill="#116D3F">UP (OK)</text>
          <text x="264" y="844" fontFamily={FONT_SANS} fontSize="11.5" fontWeight="600" fill="#0E1B24">Pull Masked e-KYC + Ration</text>

          <rect x="252" y="866" width="184" height="64" rx="10" fill="#FEF1DF" stroke="#D96B08" strokeWidth="1.8" />
          <text x="264" y="886" fontFamily={FONT_MONO} fontSize="10" fontWeight="800" fill="#9A4204">DOWN → FALLBACK</text>
          <text x="264" y="904" fontFamily={FONT_SANS} fontSize="11.5" fontWeight="700" fill="#0E1B24">Device Upload + OCR</text>
          <text x="264" y="920" fontFamily={FONT_SANS} fontSize="11" fill="#3E5260">+ Prompt-Injection Shield</text>

          <text x="66" y="968" fontFamily={FONT_SANS} fontSize="12" fontWeight="600" fill="#3E5260">
            Zero dead-ends when state e-wallet times out.
          </text>
          <text x="66" y="990" fontFamily={FONT_MONO} fontSize="11" fontWeight="700" fill="#0D5265">
            OCR text treated strictly as untrusted data.
          </text>
        </g>

        {/* 5. Consent Gate (Human Point #1) */}
        <g filter="url(#wfShadow)">
          <rect x="484" y="746" width="396" height="268" rx="18" fill="#FEF1DF" stroke="#D96B08" strokeWidth="2.8" />
          <rect x="502" y="762" width="194" height="22" rx="6" fill="#D96B08" />
          <text x="599" y="777" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10.5" fontWeight="800" fill="#FFFFFF">5 · CONSENT GATE (HUMAN #1)</text>

          <polygon points="586,806 676,858 586,910 496,858" fill="#FFFFFF" stroke="#D96B08" strokeWidth="2.4" />
          <text x="586" y="854" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="12.5" fontWeight="800" fill="#9A4204">Consent</text>
          <text x="586" y="871" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="12.5" fontWeight="800" fill="#9A4204">Granted?</text>

          <rect x="690" y="806" width="172" height="58" rx="10" fill="#E3F5EB" stroke="#116D3F" strokeWidth="1.5" />
          <text x="702" y="826" fontFamily={FONT_MONO} fontSize="10" fontWeight="800" fill="#116D3F">YES (TAP / VOICE)</text>
          <text x="702" y="843" fontFamily={FONT_SANS} fontSize="11.5" fontWeight="700" fill="#0E1B24">&ldquo;Haan Bhejo&rdquo; → Token</text>
          <text x="702" y="857" fontFamily={FONT_MONO} fontSize="10.5" fontWeight="700" fill="#116D3F">CNS-9914-OK</text>

          <rect x="690" y="872" width="172" height="56" rx="10" fill="#FDECE7" stroke="#C83E1B" strokeWidth="1.5" />
          <text x="702" y="892" fontFamily={FONT_MONO} fontSize="10" fontWeight="800" fill="#C83E1B">NO / MISSING</text>
          <text x="702" y="909" fontFamily={FONT_SANS} fontSize="11.5" fontWeight="700" fill="#0E1B24">HARD BLOCK (403)</text>
          <text x="702" y="922" fontFamily={FONT_SANS} fontSize="10.5" fill="#3E5260">Nothing leaves device</text>

          <text x="502" y="968" fontFamily={FONT_SANS} fontSize="12" fontWeight="600" fill="#0E1B24">
            Displays destination portal &amp; exact fields.
          </text>
          <text x="502" y="990" fontFamily={FONT_MONO} fontSize="11" fontWeight="700" fill="#9A4204">
            Only Tracking Agent can execute submission.
          </text>
        </g>

        {/* 6. Submit & Track (503 Retry Loop) */}
        <g filter="url(#wfShadow)">
          <rect x="912" y="746" width="478" height="268" rx="18" fill="#FFFFFF" stroke="#0D5265" strokeWidth="2.5" />
          <rect x="930" y="762" width="234" height="22" rx="6" fill="#E0F1F5" />
          <text x="1047" y="777" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10.5" fontWeight="800" fill="#0D5265">6 · SUBMIT &amp; TRACK (⚙ NO LLM)</text>
          <rect x="1172" y="762" width="200" height="22" rx="6" fill="#FEF1DF" />
          <text x="1272" y="777" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10" fontWeight="800" fill="#9A4204">GOVPORTAL SIMULATED</text>

          <polygon points="1016,806 1104,858 1016,910 928,858" fill="#FEF1DF" stroke="#C83E1B" strokeWidth="2.4" />
          <text x="1016" y="854" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="13" fontWeight="800" fill="#C83E1B">Portal</text>
          <text x="1016" y="871" textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize="13" fontWeight="800" fill="#C83E1B">503?</text>

          {/* 503 Retry Curved Loop */}
          <rect x="1124" y="802" width="248" height="60" rx="10" fill="#FDECE7" stroke="#C83E1B" strokeWidth="1.8" />
          <text x="1136" y="822" fontFamily={FONT_MONO} fontSize="10.5" fontWeight="800" fill="#C83E1B">YES (503 RETRY LOOP)</text>
          <text x="1136" y="839" fontFamily={FONT_SANS} fontSize="11.5" fontWeight="700" fill="#0E1B24">Retry with SAME Idempotency Key</text>
          <text x="1136" y="854" fontFamily={FONT_MONO} fontSize="10" fontWeight="700" fill="#0D5265">IDEM-SYN-4471-VS01 (No Duplicate!)</text>

          <path
            d="M 1248 802 C 1248 784, 1016 784, 1016 802"
            fill="none"
            stroke="#C83E1B"
            strokeWidth="2.6"
            markerEnd="url(#wfArrowCoral)"
          />

          <rect x="1124" y="872" width="248" height="58" rx="10" fill="#E3F5EB" stroke="#116D3F" strokeWidth="1.6" />
          <text x="1136" y="892" fontFamily={FONT_MONO} fontSize="10.5" fontWeight="800" fill="#116D3F">NO (200 OK · RECEIPT)</text>
          <text x="1136" y="909" fontFamily={FONT_SANS} fontSize="12" fontWeight="700" fill="#0E1B24">Submitted → SYN-REF-2026-8841</text>
          <text x="1136" y="924" fontFamily={FONT_MONO} fontSize="10" fill="#116D3F">Logged to SHA-256 Audit Chain</text>

          <text x="930" y="968" fontFamily={FONT_SANS} fontSize="12" fontWeight="600" fill="#3E5260">
            Timeline: 10:14:02 (503) → 10:14:09 (Retry) → 10:14:12 (Submitted).
          </text>
          <text x="930" y="990" fontFamily={FONT_MONO} fontSize="11" fontWeight="700" fill="#0D5265">
            Prevents double-filing on flaky rural portals.
          </text>
        </g>

        {/* 7. Operator Handoff (Human Point #2 & #3) */}
        <g filter="url(#wfShadow)">
          <rect x="1422" y="746" width="396" height="268" rx="18" fill="#FCF8F0" stroke="#D96B08" strokeWidth="2.5" />
          <rect x="1440" y="762" width="234" height="22" rx="6" fill="#D96B08" />
          <text x="1557" y="777" textAnchor="middle" fontFamily={FONT_MONO} fontSize="10.5" fontWeight="800" fill="#FFFFFF">7 · OPERATOR HANDOFF (#2 &amp; #3)</text>

          <text x="1440" y="814" fontFamily={FONT_DISPLAY} fontSize="19" fontWeight="800" fill="#073847">
            CSC / e-Mitra Sync &amp; Audit
          </text>

          <rect x="1440" y="830" width="360" height="44" rx="10" fill="#FFFFFF" stroke="#DED5C7" strokeWidth="1.2" />
          <text x="1454" y="849" fontFamily={FONT_SANS} fontSize="12.5" fontWeight="700" fill="#0E1B24">
            • Masked Case Card (XXXX-XXXX-4471)
          </text>
          <text x="1454" y="866" fontFamily={FONT_MONO} fontSize="10.5" fill="#9A4204">
            Rule verdicts LOCKED — Operator verifies docs only
          </text>

          <rect x="1440" y="882" width="360" height="44" rx="10" fill="#FEF1DF" stroke="#D96B08" strokeWidth="1.2" />
          <text x="1454" y="901" fontFamily={FONT_SANS} fontSize="12.5" fontWeight="700" fill="#9A4204">
            • Actionable e-Mitra Handoff Card
          </text>
          <text x="1454" y="918" fontFamily={FONT_SANS} fontSize="11" fill="#0E1B24">
            Step #1: Renew expired Income Cert + Conflict diff
          </text>

          <rect x="1440" y="936" width="360" height="58" rx="10" fill="#E3F5EB" stroke="#116D3F" strokeWidth="1.6" />
          <text x="1454" y="957" fontFamily={FONT_MONO} fontSize="11" fontWeight="800" fill="#116D3F">
            ✓ AUDIT CHAIN GREEN (23 / 23 HASHES VALID)
          </text>
          <text x="1454" y="978" fontFamily={FONT_SANS} fontSize="12" fontWeight="600" fill="#0E1B24">
            Live status syncs back to Ramesh&apos;s phone
          </text>
        </g>
      </svg>
    </div>
  );
};

export default WorkflowSvg;
