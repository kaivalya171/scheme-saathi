# Scheme Saathi — Agentic Citizen Service Navigator (GENISYS '27 · PS 02)

A UI/UX-only clickable prototype and slide-screenshot suite for **Scheme Saathi**, a voice-first welfare caseworker for Hindi/Hinglish citizens and CSC / e-Mitra operators.

> **Integrity Notice:** This repository contains **zero live backend calls, zero live LLMs, and zero real government APIs**. All schemes carry a `(DEMO)` suffix, all numeric thresholds/dates/reference IDs are synthetic (`DEMO DATA`), and evaluation metrics are pre-registered **TARGETS** (`pending` measurement).

---

## How to Run

### 1. Interactive Clickable Prototype
```bash
npm install
npm run dev
```
Open `http://127.0.0.1:5173`:
- **`/` or `/demo`**: Full interactive prototype (Citizen Phone flow + Desktop Consoles + Language toggle `हिन्दी / Hinglish / EN`).
- **`/gallery`**: Slide-ordered index of all 23 screenshots with dimensions and copy-ready captions.
- **Press `D`**: Opens the hidden **Demo Controls** drawer to flip live failure & conflict toggles.
- **Query Params**:
  - `?shot=1` hides dev chrome, scrollbars, and disables CSS/Framer animations for deterministic captures.
  - `?annotate=1` shows numbered callout badges (`1, 2, 3...`) and a slide legend overlay.

### 2. Regenerate All 2x Slide Screenshots
```bash
npm run shots
```
Starts Vite automatically, waits for fonts and network idle, and captures all PNGs at `2x` device scale factor into `/screenshots/`.

---

## Scenario Toggles (`D` Key Drawer)

| Toggle Key | Behavior When Flipped |
|---|---|
| `circularFlipped` | Switches Kisan Support Scheme (DEMO) between the stale Apr 2024 Brochure (`₹1,50,000` cap) and the newer Jun 2025 Dept. Circular (`₹1,00,000` cap). |
| `undocumentedConflict` | Highlights the equal-rank undocumented precedence conflict requiring human escalation. |
| `certExpired` | Flags the Income Certificate as EXPIRED and inserts `"Renew at e-Mitra"` as Step #1 in the reordered checklist. |
| `bigPdf` | Shows automatic document compression (`6.8 MB → 1.4 MB`, synthetic) with verified legibility. |
| `digilockerFail` | Simulates a DigiLocker (Simulated) outage and automatic fallback to Device Upload + OCR. |
| `portal503` | Simulates GovPortal `503 Service Unavailable` recovery via idempotent retry (`no duplicate`). |
| `tamperedAudit` | Corrupts Audit Log row `#14` to demonstrate SHA-256 hash-chain tamper detection. |

---

## Shot-to-Slide Mapping

| Slide | Shot ID & File | Dimensions | Description |
|---|---|---|---|
| Slide 01 | `s01-hero.png` | `1920x1080` | Title hero with team placeholders and GENISYS '27 PS 02 tag |
| Slide 03 | `s03-composite.png` | `1920x1080` | Five Moves composite: 3 phone bezels with numbered callouts |
| Slide 03a | `s03a-intake.png` / `s03a-intake-slide.png` | `390x844` / `1920x1080` | Voice intake, Hinglish transcript, slot confidence, read-back |
| Slide 03b | `s03b-shortlist.png` / `s03b-shortlist-slide.png` | `390x844` / `1920x1080` | 4 outcome cards + expanded Why-Not + verifiable counterfactual |
| Slide 03c | `s03c-conflict.png` | `1440x900` | Brochure vs Dept. Circular, authority ladder, Flip Circular toggle |
| Slide 03d | `s03d-documents.png` / `s03d-documents-slide.png` | `390x844` / `1920x1080` | Doc checklist, expired cert re-plan, PDF compression, OCR edit |
| Slide 03e | `s03e-consent.png` / `s03e-consent-slide.png` | `390x844` / `1920x1080` | Consent Gate, field provenance, tap/voice approval |
| Slide 04 | `s04-architecture.png` | `1920x1080` | Hand-built SVG system architecture (LangGraph, JSONLogic, 3 human gates) |
| Slide 05 | `s05-workflow.png` | `1920x1080` | Hand-built SVG agentic workflow & Re-plan loop |
| Slide 05a | `s05a-tracking.png` / `s05a-tracking-slide.png` | `390x844` / `1920x1080` | 503 idempotent retry, status stepper, e-Mitra counter fallback |
| Slide 05b | `s05b-operator.png` | `1440x900` | Masked CSC / e-Mitra operator workbench with locked verdicts |
| Slide 07a | `s07a-audit-verified.png` | `1440x900` | Hash-chained audit log — green verified (23 entries) |
| Slide 07a | `s07a-audit-tampered.png` | `1440x900` | Hash-chained audit log — red chain broken at row 14 |
| Slide 07b | `s07b-safety.png` | `1440x900` | 6-card Safety Boundaries & Guardrail Enforcement board |
| Slide 08 | `s08-composite.png` | `1920x1080` | MVP composite pairing Operator Console + Citizen Phone |
| Slide 09 | `s09-eval.png` | `1440x900` | Pre-registered TARGET evaluation metrics (pending measured) & 6 red-team cases |
| Slide 10 | `s10-filmstrip.png` | `1920x1080` | 6-frame 3-minute live demo timeline |
| Appendix | `ps-coverage.png` | `1920x1080` | PS 02 requirement-to-screen traceability matrix |

---

## ACKNOWLEDGEMENTS

This UI/UX prototype and screenshot pipeline were built using the following open-source libraries, self-hosted typefaces, and design tools:

- **Framework & Routing:** React 18 (`react`, `react-dom`), TypeScript, Vite (`vite`, `@vitejs/plugin-react`), React Router (`react-router-dom`)
- **Styling & Motion:** Tailwind CSS (`tailwindcss`, `postcss`, `autoprefixer`), Framer Motion (`framer-motion`)
- **Icons:** Lucide React (`lucide-react`)
- **Self-Hosted Fonts (Fontsource):**
  - `@fontsource/inter`
  - `@fontsource/plus-jakarta-sans`
  - `@fontsource/noto-sans-devanagari`
  - `@fontsource/jetbrains-mono`
- **Design Exploration:** Google Stitch (`StitchMCP`) for initial layout & civic-tech design system exploration
- **Screenshot Automation:** Playwright (`playwright` + Chromium headless browser at 2x device scale factor)
