# Choice Equity Broking — AI-Powered Competitive Intelligence Platform

**Turning Fragmented Stockbroking Filings, Pricing Schedules, and Exchange Complaints into Grounded, Choice-First Executive Decisions with Google Gemini**

[![Live Platform](https://img.shields.io/badge/Live%20Platform-choice--broking--intel--2026.netlify.app-1D4ED8?style=flat-square)](https://choice-broking-intel-2026.netlify.app)
[![AI Engine](https://img.shields.io/badge/AI%20Core-Gemini%20(Grounded%20RAG%20%2B%20Fallback)-059669?style=flat-square)](#2-how-ai-helps-choice-management-make-decisions)
[![Frontend](https://img.shields.io/badge/Frontend-React%2018%20%C2%B7%20TypeScript%20%C2%B7%20Vite%206-0F172A?style=flat-square)](#6-technical-architecture--deployment)

[Live Dashboard](https://choice-broking-intel-2026.netlify.app) · [How AI Helps](#1-why-ai-first-competitive-intelligence) · [AI Decision Engine](#2-how-ai-helps-choice-management-make-decisions) · [Business Diagnosis](#3-executive-business-diagnosis-ai-synthesized) · [Peer Benchmarks](#4-verified-competitive-benchmarks-fy24--mar-2026) · [Strategic Roadmap](#5-strategic-turnaround-roadmap) · [Deployment](#6-technical-architecture--deployment)

---

## 1. Why AI-First Competitive Intelligence

Traditional competitive dashboards stop at static tables—leaving leadership, strategy teams, and analysts to manually cross-reference investor filings, tariff schedules, MTF borrowing slabs, branch directories, and NSE complaint logs.

This platform places a **Choice-First AI Business Analyst (Google Gemini via Serverless Functions)** on top of an audited dataset comparing **Choice Equity Broking** against **Zerodha**, **Groww**, **Angel One**, and **Upstox**—converting raw market facts into decision-ready consulting briefs in seconds.

| Traditional Static Dashboard | Choice AI-Powered Intelligence Platform |
|---|---|
| Readers hunt manually across separate revenue, pricing, map, and complaint tabs | **One natural-language query** pulls matching facts across all domains into a single executive brief |
| AI chatbots often invent numbers or blend incompatible financial scopes | **Retrieval-grounded AI** reads only audited project records, separates consolidated vs. standalone scopes, and refuses to guess missing numbers |
| Recommendations sit as generic bullets disconnected from real metrics | Every AI answer links **Choice Position → Peer Benchmark → Evidence → Gap → Action → Target KPI** |
| Stops working if an external LLM API times out or hits quota limits | **Dual-engine continuity** seamlessly falls back to a deterministic verified-data rule engine with zero downtime |

---

## 2. How AI Helps Choice Management Make Decisions

### A. Retrieval-Grounded AI Decision Pipeline

```mermaid
flowchart LR
    Q["Management / Analyst Query"] --> R["Domain Context Retriever<br/>(retrieveVerifiedContext)"]
    R -->|Selects Verified Financials, Tariffs,<br/>Products, Geography & Complaints| S["Serverless AI Gateway<br/>(netlify/functions/analyst.ts)"]
    S -->|Server-Only GEMINI_API_KEY +<br/>Comparability & Grounding Rules| G["Google Gemini<br/>(gemini-3.5-flash-lite / flash-latest)"]
    G -->|Structured JSON + 18s Timeout| V{"isValidStructuredResponse()"}
    V -->|Verified Structure| LIVE["Live Gemini AI (Grounded)<br/>6-Part Choice-First Brief"]
    V -->|429 / Timeout / Malformed / Offline| FB["Verified Data Engine (Fallback)<br/>Deterministic Grounded Brief"]
```

### B. How AI Solves Real Business Questions for Choice

| What Leadership / Reviewers Ask | What Data AI Retrieves Automatically | How AI Turns It Into a Business Decision |
|---|---|---|
| *"Why is Zerodha more competitive than Choice in brokerage?"* | Standard `0.20%` vs `₹0` delivery, `₹25/lot` options vs `₹20`, `~18%` vs `14.60%` MTF, `₹200` vs `₹300` AMC, Free OpenAPI | Quantifies the exact `₹200` gap on a `₹1L` delivery trade & `+340 bps` MTF spread, then recommends a FinX `₹0`/`₹20` delivery tier + `~14.9%` MTF slab |
| *"How can Choice compete with Groww in customer acquisition?"* | `2.40L` active / `0.49%` share out of `>10.86L` demat accounts vs Groww `130.2L` (`26.46%`), `4.1★` vs `4.8★`, `₹0` Groww AMC | Pinpoints Choice's `~22%` demat activation bottleneck (`~8.4L` dormant accounts) and prescribes a 3-step Direct MF + SIP onboarding flow & Year-2 AMC waivers |
| *"What features does Angel One offer that Choice should consider?"* | Angel One `75.8L` active, `4.4★` app, `ARQ Prime`, `0.0159%` FY26 complaints vs Choice `0.1021%`, `4.1★`, `₹5,577 Cr` Wealth AUM | Benchmarks Angel One's turnaround (halving NSE complaints YoY) and prescribes market-open stability fixes + self-serve support automation |
| *"How does Choice compare with Upstox in customer experience?"* | Choice `4.1★` / `0.1021%` FY26 complaints vs Upstox `4.3★` / `0.0431%`, plus MouthShut & Play Store recurring themes | Highlights Choice's `2.4x` higher FY26 complaint ratio while warning from Upstox's YoY client drop (`27.5L → 20.36L` Chittorgarh base) that fee surprises accelerate churn |
| *"Which cities should Choice target to compete with Angel One?"* | `210+` Choice offices across `20–24` states (incl. Tier-2 hubs), Angel One `10,000+` APs, missing city client counts (`Insufficient Data`) | Stops blind branch capex: clarifies Choice CBA vs Angel One AP comparability limits and recommends internal KYC pincode validation before opening new hubs |

### C. Enterprise AI Trust & Governance Controls

1. **Zero-Hallucination Refusal Rule:** Prompting and retrieval logic strictly forbid inventing figures. Queries asking for undisclosed data (e.g., city-wise customer counts, FY25 Choice Equity Broking standalone PAT, or headcounts) explicitly return **`"Insufficient verified data to answer this question"`**.
2. **Financial & Partner Scope Locks:** AI system instructions enforce separating **Choice International Consolidated** (`₹921.7 Cr` rev / `₹162.7 Cr` PAT) from **Choice Equity Broking Standalone** (`₹349.47 Cr` FY24 rev), and prevent treating multi-product Choice CBA vs. broking-only Angel One AP comparisons as verified proof.
3. **Strict Schema Enforcement:** Every Gemini response is parsed and verified server-side (`isValidStructuredResponse`) across all 6 mandatory executive fields before rendering; malformed or timed-out calls trigger the deterministic verified-data fallback ([aiAnalystEngine.ts](src/utils/aiAnalystEngine.ts)).
4. **Transparent Review Classifier (`Module 07`):** Distinct from generative Gemini reasoning, customer feedback CSV analysis ([reviewAnalyzer.ts](src/utils/reviewAnalyzer.ts)) runs transparent **star-rating and keyword-matching rules** (not ML/NLP) with explicit disclosure of the small built-in Choice sample (`2` MouthShut excerpts).

---

## 3. Executive Business Diagnosis (AI-Synthesized)

Using the platform's verified metrics and AI synthesis, Choice's competitive position comes down to **three structural insights**:

- **Reach Is Not the Problem — Activation Is:** Choice already spans **`210+` offices** across **`20–24` states**, **`67,000+` CBAs**, and **`>10.86 Lakh` demat accounts**, yet only **`~22%`** (`2.40 Lakh`) traded on the NSE in March 2025 (`0.49%` share; `2.53 Lakh` in March 2026). Converting existing `~8.4 Lakh` dormant sign-ups is far cheaper than buying new users via ads.
- **Strong Under-Promoted Moats Exist:** Choice beats Groww (`~₹499/mo` Trade API) and Zerodha live-data Connect (`₹500/mo`) on **Free OpenAPI**, beats Zerodha/Upstox (`₹300`) and Angel One (`₹240`) on **`₹200/yr` AMC**, and offers **`~₹10–15 + GST` DP sell charges** (vs `₹20 + GST` at Groww, Angel One, and Upstox) alongside Wealth (`₹5,577 Cr` AUM), Insurance (`₹93 Cr`), and NBFC (`~12%` revenue).
- **Preventable Pricing & UX Friction Causes Churn:** Standard `0.20%` delivery brokerage, `₹25/lot` standard options fees, `~18.00%` MTF interest (`+301–340 bps` above Zerodha/Groww/Angel One), a `4.1★` app score, and a `0.1021%` FY26 NSE complaint rate (`6.4x–9.5x` above Angel One & Zerodha) push active traders to competitors.

> [!IMPORTANT]
> **Comparability Note:** Choice's FY25 revenue (`₹921.7 Cr`) and PAT (`₹162.7 Cr`) reflect **Choice International Ltd. Parent Consolidated**, whereas Zerodha and Upstox operate primarily as broking businesses. Scope notes appear beside every financial table and AI financial summary.

---

## 4. Verified Competitive Benchmarks (FY24 – Mar 2026)

### Financial Scale & Market Share

| Metric | **Choice** *(Benchmark)* | Zerodha | Groww | Angel One | Upstox |
|---|---|---|---|---|---|
| **Business Model** | Hybrid (Branches + CBAs + FinX) | Online-Only Discount | Online-First App | Hybrid Super-App + APs | Online-First Discount |
| **FY25 Revenue / Income** | `₹921.7 Cr` *(Consol.)* | `~₹8,809 Cr` | `~₹4,056 Cr` | `₹5,238 Cr` *(Consol.)* | `~₹1,208 Cr` *(Total)* |
| **FY25 Net Profit (PAT)** | `₹162.7 Cr` *(Consol.)* | `~₹4,231 Cr` | `~₹1,819 Cr` | `₹1,172 Cr` *(Consol.)* | `~₹215 Cr` *(Consol.)* |
| **FY25 Net Margin** | `17.65%` *(Consol.)* | `48.03%` | `44.85%` | `22.37%` | `17.80%` |
| **Revenue Growth (FY24→25)** | `+21.39%` | `+5.88%` *(vs standalone)* | `+28.97%` | `+22.61%` | `-7.86%` |
| **NSE Active Clients (Mar 25)** | `2.40 Lakh` (`2.53L` Mar 26) | `78.80 Lakh` | `130.20 Lakh` | `75.80 Lakh` | `27.50 Lakh` |
| **Active Growth / NSE Share** | `+24.89%` / `0.49%` | `+8.09%` / `16.02%` | `+36.48%` / `26.46%` | `+24.06%` / `15.41%` | `+9.13%` / `5.59%` |

### Product Economics, Pricing & Customer Trust

| Parameter | **Choice** *(Benchmark)* | Zerodha | Groww | Angel One | Upstox |
|---|---|---|---|---|---|
| **Online Opening / AMC (Yr 2+)** | `₹0` / `₹200 + GST` | `₹0` / `₹300 + GST` | `₹0` / `₹0 Lifetime` | `₹0` / `₹240 + GST` | `₹0` / `₹300 + GST` |
| **Equity Delivery** | `0.20%` *(standard)* | `₹0` *(Free)* | `₹20` or `0.1%` *(min ₹5)* | `₹20` or `0.1%` *(min ₹5)* | `₹20` or `2.5%` *(cap ₹20)* |
| **Intraday / Options** | `0.02%` / `₹25/lot` *(₹20 disc.)* | `₹20` or `0.03%` / `₹20` | `₹20` or `0.1%` / `₹20` | `₹20` or `0.1%` / `₹20` | `₹20` or `0.1%` / `₹20` |
| **DP Sell / MTF Rate** | `~₹10–15` / `~18.00% p.a.` | `₹13` / `~14.60% p.a.` | `₹20` / `~14.95% p.a.` | `₹20` / `~14.99% p.a.` | `₹20` / `~18.25% p.a.` |
| **Trading APIs (Algo)** | **Free OpenAPI** | Free orders / `₹500/mo` data | `~₹499/mo` Trade API | Free SmartAPI | Free Developer API |
| **Play Store / FY26 Complaints** | `4.1★` / `0.1021%` | `4.4★` / `0.0107%` | `4.8★` / `0.0113%` | `4.4★` / `0.0159%` | `4.3★` / `0.0431%` |

---

## 5. Strategic Turnaround Roadmap

> [!NOTE]
> Target KPIs below are **proposed management targets — illustrative strategic objectives, not actual results or guaranteed forecasts**.

| Horizon | Priority | Concrete Actions | Proposed Target KPI |
|---|---|---|---|
| **0–3 Months** | **1. App Stability & Trust** | Eliminate 9:15 AM FinX freezes; add pre-order exact fee previews; audit RM scripts; automate support tracking | FinX `4.1★ → ≥4.5★`; NSE complaints `0.1021% → <0.03%` |
| **3–6 Months** | **2. Pricing & MTF Reform** | Introduce `₹0`/`₹20`-capped digital delivery plan + `~14.9%` tiered MTF pricing; highlight `₹200` AMC & lower DP fees | Self-serve delivery volume `+50%`; MTF book `+35% YoY` |
| **6–12 Months** | **3. Demat & Partner Activation** | Convert `~8.4L` inactive demat accounts via 3-step Mutual Fund + SIP flows, QR partner links, and Free OpenAPI | Active ratio `~22% → 40%+`; `5.0L+` NSE active clients |
| **6–18 Months** | **4. Pincode-Led Tier-2 Activation** | Score internal KYC pincode demand to activate Choice's existing `210+` offices (incl. Coimbatore, Bhubaneswar, Guwahati, Chandigarh, Ludhiana) digitally | `2x` partner-led active clients; higher online revenue share |

---

## 6. Technical Architecture & Deployment

- **Frontend:** React `^18.3.1`, TypeScript `~5.6.2`, Vite `^6.0.5`, Tailwind CSS `^4.0.0`, Recharts `^2.15.0`, Lucide React `^0.468.0`
- **AI Serverless Runtime:** Netlify Functions ([netlify/functions/analyst.ts](netlify/functions/analyst.ts)) → Google Gemini (`gemini-3.5-flash-lite` with `gemini-flash-latest` fallback)

### Local Build & Verification
```bash
npm ci                # Reproducible lockfile install
npx tsc --noEmit      # TypeScript validation
npm run build         # Production bundle -> dist/
npm run dev           # Local Vite dev server (http://localhost:5173)
```

### Netlify Deployment & API Security
`netlify.toml` builds `npm run build`, publishes `dist/`, and bundles `netlify/functions/`.
1. Keep `GEMINI_API_KEY` strictly inside **Netlify Site configuration → Environment variables**—never prefix with `VITE_` or store keys in `src/`.
2. Trigger a redeploy (**Deploys → Trigger deploy → Deploy site** or `npx netlify-cli deploy --prod`) after saving `GEMINI_API_KEY`.
3. Verify at https://choice-broking-intel-2026.netlify.app under **09 · AI Business Analyst** (`Live Gemini AI (Grounded)` badge when live; `Verified Data Engine (Fallback)` when unavailable).

<details>
<summary><strong>10 Interactive Modules & Repository Tree (Click to Expand)</strong></summary>

```text
├── netlify/functions/analyst.ts    # Server-only Gemini endpoint, 18s timeout & JSON schema validator
├── src/
│   ├── components/                 # Badges, collapsible panels, delta tables, India SVG map, glossary
│   ├── data/
│   │   ├── types.ts                # Strict TypeScript interfaces
│   │   └── verifiedData.ts         # Audited dataset across 5 brokers (FY24–Mar 2026)
│   ├── sections/
│   │   ├── OverviewSection.tsx               # 01–02: Benchmark KPIs, scorecard & peer models
│   │   ├── BusinessPerformanceSection.tsx    # 03: 4 essential charts + collapsible financial matrix
│   │   ├── ProductsSection.tsx               # 04: Product parity matrix (APIs, MFs, NBFC, Bonds)
│   │   ├── PricingSection.tsx                # 05: Brokerage & MTF simulators + tariff deltas
│   │   ├── GeographySection.tsx              # 06: Interactive India map + 17-hub directory
│   │   ├── CustomerExperienceSection.tsx     # 07: App ratings, NSE complaints, CSV analyzer & themes
│   │   ├── GapAndSwotSection.tsx             # 08: Gap cards + evidence-tagged SWOT
│   │   ├── AiAnalystSection.tsx              # 09: Grounded Gemini AI Business Analyst UI
│   │   └── RecommendationsSection.tsx        # 10: 4 strategic priorities & labelled KPIs
│   ├── utils/
│   │   ├── aiAnalystEngine.ts      # Context retriever + deterministic rule-based fallback
│   │   ├── comparison.ts           # Choice − Peer delta & % calculators
│   │   └── reviewAnalyzer.ts       # Rating/keyword review classifier + CSV importer
│   ├── App.tsx                     # Continuous scroll presentation, scroll spy & reading progress
│   └── index.css                   # Tailwind v4 & tabular numerals
├── .env.example                    # Placeholder variable documentation (no secrets)
├── netlify.toml                    # Build, publish & serverless function config
└── package-lock.json               # Reproducible lockfile
```

</details>
