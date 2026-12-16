# Choice Equity Broking — Competitive Intelligence Platform

> **Client Engagement Brief:** A Choice-first strategic benchmarking platform evaluating **Choice Equity Broking** against **Zerodha**, **Groww**, **Angel One**, and **Upstox** across financial performance, product depth, pricing/MTF economics, physical & partner distribution, customer experience, competitive gaps, and management priorities.

**Live Production Dashboard:** https://choice-broking-intel-2026.netlify.app

---

## 1. Executive Mandate & Central Question

Every module in this platform is built around a single management question:

> *"Compared with its four largest retail broking competitors, where is Choice Equity Broking winning, where is it losing, and what concrete actions should leadership prioritize next?"*

Rather than presenting five disconnected company profiles, **Choice** is anchored as the benchmark across every chart, difference table (`Choice − Peer` and `% delta`), interactive simulator, gap card, and AI analyst response.

---

## 2. Executive Findings Snapshot (FY24 – Mar 2026 Verified Public Data)

### Where Choice Leads or Competes (`4` Tracked Areas)
- **Developer & Algo API Advantage:** Choice FinX **OpenAPI** offers free REST and WebSocket trading APIs (AlgoTest & Quantsapp integrated), whereas Groww Trade API (`~₹499/mo`) and Zerodha's live-data Connect plan (`₹500/mo`) charge monthly subscriptions.
- **Account Maintenance & Sell-Side DP Economics:** Choice's **`₹200 + GST/yr`** AMC (Year 2+) undercuts Zerodha & Upstox (`₹300 + GST`) and Angel One (`₹240 + GST`), while its **`~₹10–15 + GST`** (`0.02%`, min `₹10`) DP sell fee edges Groww, Angel One, and Upstox (`₹20 + GST`) and matches or edges Zerodha (`₹13 + GST`). All 5 offer `₹0` online individual account opening.
- **Client Acquisition Momentum:** Choice's NSE active client growth (**`+24.89%`** YoY, `192,184 → 240,022` Mar 2024→2025; rising to `253,179` in Mar 2026) outpaced Zerodha (`+8.09%`) and Upstox (`+9.13%`), matching Angel One (`+24.06%`).
- **Diversified Revenue Resilience:** Parent group **Choice International Ltd.** grew FY25 consolidated revenue **`+21.4%`** to **`₹921.7 Cr`** and PAT **`+24.3%`** to **`₹162.7 Cr`** across Broking & Distribution (`~62%`), NBFC lending (`~12%`), Wealth AUM (`₹5,577 Cr`), and Insurance (`₹93 Cr` premium).

### Where Choice Trails & Must Act (`6` Tracked Gaps · `1` Insufficient Data)
- **Demat-to-Active Conversion (`0.49%` NSE Share):** Only **`~22%`** (`2.40L`) of Choice's `>10.86L` demat accounts traded on NSE in Mar 2025, trailing Groww (`130.2L`, `26.46%`), Zerodha (`78.8L`, `16.02%`), Angel One (`75.8L`, `15.41%`), and Upstox (`27.5L`, `5.59%`).
- **Delivery & Options Pricing Friction:** Choice's published standard schedule lists **`0.20%` Equity Delivery**, **`0.02%` Intraday/Futures**, and **`₹25/lot` Options** (alongside `₹20/order` discount plans), making standard delivery up to `₹200` on a `₹1L` order vs. `₹0` at Zerodha and `₹20` cap at Groww, Angel One, and Upstox.
- **MTF Borrowing Cost (`+301–340 bps` Premium):** Choice's **`~18.00% p.a.`** (`~0.049%/day`) MTF interest rate is materially costlier than Zerodha (`~14.60%`), Groww (`~14.95%`), and Angel One (`~14.99%`).
- **App Experience & Formal NSE Complaint Ratio:** Choice FinX holds **`4.1★`** on Google Play (`~22.9K` reviews) vs. Groww (`4.8★`), Zerodha & Angel One (`4.4★`), and Upstox (`4.3★`). Choice's FY26 NSE complaint rate (**`0.1021%`**, `265 / 259,584`) is **`6.4x–9.5x`** higher than Angel One (`0.0159%`), Groww (`0.0113%`), and Zerodha (`0.0107%`), driven by per-lot vs. per-order fee confusion and market-open app lag.
- **Missing Public Granularity:** Exchange and regulatory filings do **not** publish city-by-city active customer counts per broker (**`Insufficient Data`**).

---

## 3. Consulting Architecture (10 Structured Presentation Modules)

The frontend (`src/App.tsx`) flows sequentially like an executive consulting deck with section progress tracking and an integrated plain-English finance glossary (`GlossaryModal.tsx`):

| # | Module | Source File | Analytical Focus |
|---|---|---|---|
| **01** | **Project Overview** | `src/sections/OverviewSection.tsx` | Benchmark KPIs, Leading vs. Falling-Behind scorecard |
| **02** | **Competitor Overview** | `src/sections/OverviewSection.tsx` | Structural positioning of Choice vs. 4 direct peers |
| **03** | **Business Performance** | `src/sections/BusinessPerformanceSection.tsx` | 4 core charts + collapsible financial & client delta matrix with scope warnings |
| **04** | **Products & Services** | `src/sections/ProductsSection.tsx` | APIs, Mutual Funds, Insurance/NBFC (incl. Zerodha Capital/Ditto), Research, Bonds, US Stocks |
| **05** | **Pricing & Brokerage** | `src/sections/PricingSection.tsx` | Tabbed Brokerage Cost & MTF Interest Simulators + full tariff matrix (`Delta vs Peer`) |
| **06** | **Geographical Presence** | `src/sections/GeographySection.tsx` | Interactive India branch map (`IndiaBranchMap.tsx`), regional concentration, 17-hub directory, Tier-2 activation notes |
| **07** | **Customer Experience** | `src/sections/CustomerExperienceSection.tsx` | Play Store ratings, Chittorgarh FY25/FY26 NSE complaint ratios, CSV Review Analyzer, Qualitative Themes |
| **08** | **Gap Analysis & SWOT** | `src/sections/GapAndSwotSection.tsx` | Status-filtered gap cards + Choice SWOT tagged by *Verified Evidence* vs. *Hypothesis* |
| **09** | **AI Business Analyst** | `src/sections/AiAnalystSection.tsx` | Choice-first Gemini analyst via Netlify Functions + grounded fallback engine |
| **10** | **Strategic Roadmap** | `src/sections/RecommendationsSection.tsx` | 4 prioritized workstreams linking Problem → Evidence → Execution → Proposed KPIs |

---

## 4. Recommended Strategic Priorities (Action Plan)

> *Note: All forward-looking KPI targets below are **Proposed management targets — illustrative strategic objectives, not actual results or guaranteed forecasts**.*

1. **Priority 1 — App Stability & Pricing Trust:** Fix 9:15–9:30 AM Choice FinX freezes, enforce upfront pre-order brokerage previews, audit sales scripts, and automate in-app complaint SLAs *(Target: `4.1★ → ≥4.5★`, NSE complaints `0.1021% → <0.03%`)*.
2. **Priority 2 — Self-Serve Delivery & Tiered MTF Pricing:** Launch a clear `₹0` or `₹20`-capped digital delivery plan inside FinX, introduce a `~14.9%` MTF tier for active balances, and spotlight Choice's `₹200` AMC and lower DP sell fees *(Target: `+50%` self-serve delivery volume, `+35% YoY` MTF book)*.
3. **Priority 3 — Dormant Demat & Partner Activation:** Convert `~8.4L` inactive demat accounts (`~22%` active ratio) via a 3-step Mutual Fund + SIP flow, QR/digital partner onboarding links, and Free OpenAPI promotion *(Target: `~22% → 40%+` active ratio, `5.0L+` active clients)*.
4. **Priority 4 — Data-Led Geographical Activation:** Choice already operates `210+` offices across `20–24` states (including Tier-2 cities such as Coimbatore, Madurai, Trichy, Bhubaneswar, Guwahati, Ranchi, Chandigarh, and Ludhiana). Cross-reference internal KYC pincode demand with SEBI state disclosures to activate existing branches digitally before committing capital to new brick-and-mortar locations.

---

## 5. AI Business Analyst & Analytical Governance

### AI Grounding Architecture
```text
React Frontend (AiAnalystSection + retrieveVerifiedContext)
   └─► POST /.netlify/functions/analyst (Netlify Serverless Function)
          ├─► Server reads process.env.GEMINI_API_KEY (never exposed to browser)
          ├─► Calls Google Gemini (gemini-3.5-flash-lite, fallback: gemini-flash-latest)
          ├─► Validates structured JSON schema + 18s timeout + 429/5xx handling
          └─► On unavailability ─► Verified Data Engine (src/utils/aiAnalystEngine.ts)
```

- **6-Part Executive Output Contract:** Every response returns *(1) Choice's Position*, *(2) Competitor Comparison*, *(3) Supporting Evidence*, *(4) Competitive Gap*, *(5) Recommended Action & Relevance to Choice*, and *(6) Key Metric to Track*.
- **Zero-Fabrication Guardrail:** Out-of-scope queries (e.g., city-wise active client counts, FY25 Choice Equity Broking standalone PAT, employee salaries) explicitly return *"Insufficient verified data to answer this question directly from the project dataset."*

### Data Credibility & Comparability Controls
- **Entity Scope Separation:** Choice's FY25 financials (`₹921.7 Cr` revenue, `₹162.7 Cr` PAT) are explicitly flagged as **Choice International Ltd. Parent Consolidated**, distinct from **Choice Equity Broking Pvt. Ltd.** standalone (`₹349.47 Cr` revenue, `₹89.12 Cr` PBT in FY24) and standalone broking peers.
- **CBA vs. Angel One AP Limitation:** Because Choice CBAs sell multi-vertical products (insurance, loans, mutual funds, broking) while Angel One APs focus primarily on broking, partner-level productivity comparisons are strictly tagged as **"Illustrative hypothesis — not directly comparable"** rather than verified evidence.
- **Review Analysis Transparency:** Tab 3 (`reviewAnalyzer.ts`) uses transparent star-rating and keyword rules (not ML/NLP), discloses the built-in Choice sample size (`2` MouthShut excerpts), and separates observed CSV/sample records from manually curated qualitative themes in Tab 4.

---

## 6. Technology Stack & Repository Structure

- **Frontend:** React `^18.3.1`, TypeScript `~5.6.2`, Vite `^6.0.5`, Tailwind CSS `^4.0.0`, Recharts `^2.15.0`, Lucide React `^0.468.0`
- **Serverless Backend:** Netlify Functions (`netlify/functions/analyst.ts`)

```text
├── netlify/
│   └── functions/
│       └── analyst.ts            # Server-only Gemini integration & JSON schema validator
├── src/
│   ├── components/               # Reusable badges, tables, India SVG map, glossary modal
│   ├── data/
│   │   ├── types.ts              # Strict TypeScript interfaces
│   │   └── verifiedData.ts       # Audited financial, pricing, product, geo & CX dataset
│   ├── sections/                 # 10 modular presentation sections (01–10)
│   ├── utils/
│   │   ├── aiAnalystEngine.ts    # Context retriever + verified rule-based fallback
│   │   ├── comparison.ts         # Exact Choice − Competitor delta & % math
│   │   └── reviewAnalyzer.ts     # Transparent rating/keyword classifier + CSV parser
│   ├── App.tsx                   # Scroll-driven layout, IntersectionObserver & progress bar
│   └── index.css                 # Tailwind v4 & tabular number styling
├── .env.example                  # Placeholder for server-side GEMINI_API_KEY
├── netlify.toml                  # Build, publish (dist/), and functions routing config
└── package-lock.json             # Reproducible lockfile installation
```

---

## 7. Local Development & Netlify Deployment Runbook

### Local Setup & Verification
```bash
npm ci                # Clean install from package-lock.json
npx tsc --noEmit      # TypeScript verification
npm run build         # Production bundle (tsc -b && vite build -> dist/)
npm run dev           # Local Vite dev server (http://localhost:5173)
```

### Netlify Deployment Configuration
`netlify.toml` is pre-configured for zero-config CI/CLI builds:
```toml
[build]
  command = "npm run build"
  publish = "dist"
  functions = "netlify/functions"
```

1. **Security Rule:** `GEMINI_API_KEY` must **only** be stored in Netlify server environment variables—never prefixed with `VITE_` and never embedded in `src/`.
2. **Configure `GEMINI_API_KEY` on Netlify:**
   - Open **Netlify Dashboard → `choice-broking-intel-2026` → Site configuration → Environment variables**.
   - Add **`GEMINI_API_KEY`** with your Google AI Studio API key.
   - **Redeploy Required:** Trigger a fresh deploy (**Deploys → Trigger deploy → Deploy site**, or run `npx netlify-cli deploy --prod`) so Netlify injects the variable into `netlify/functions/analyst.ts`.
3. **Verify Live AI Analyst:**
   - Open the deployed site, scroll to **09 · AI Business Analyst**, confirm the clean empty state, and click **"Why is Zerodha more competitive than Choice in brokerage?"**.
   - With a valid key active, the response header displays **`Live Gemini AI (Grounded)`**. If the Gemini service is unreachable or unconfigured, it safely displays **`Verified Data Engine (Fallback)`** with a calm notice.
