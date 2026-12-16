import { AnalystStructuredResponse } from '../data/types';
import {
  CHOICE_VERIFIED_CITIES,
  CUSTOMER_METRICS,
  CUSTOMER_SENTIMENT,
  EXPANSION_OPPORTUNITIES,
  FINANCIAL_METRICS,
  GAP_ANALYSIS_ITEMS,
  GEO_COMPARISON,
  PRICING_PARAMETERS,
  PRODUCT_FEATURES,
} from '../data/verifiedData';

export const EXAMPLE_ANALYST_QUESTIONS: string[] = [
  'Why is Zerodha more competitive than Choice in brokerage?',
  'How can Choice compete with Groww in customer acquisition?',
  'What features does Angel One offer that Choice should consider?',
  'How does Choice compare with Upstox in customer experience?',
  'Which competitor is outperforming Choice financially?',
  "What are Choice's biggest competitive weaknesses?",
  'Which cities should Choice target to compete with Angel One?',
  'What should Choice prioritize to improve customer retention?',
];

const TARGET_LABEL =
  'Proposed management target — illustrative strategic objective, not an actual result or guaranteed forecast: ';

/**
 * Retrieves relevant verified context slices from the local project dataset
 * before sending to the Netlify Gemini serverless function.
 */
export function retrieveVerifiedContext(query: string): string {
  const q = query.toLowerCase();
  const chunks: string[] = [];

  chunks.push(
    'CORE GAP SUMMARY:\n' +
      GAP_ANALYSIS_ITEMS.map(
        (g) =>
          `- ${g.parameter} [${g.classification}]: Choice=${g.choicePosition} | Leader=${g.leadingCompetitor} (${g.leadingCompetitorMetric}) | Gap=${g.competitiveGap} | Action=${g.recommendedImprovement} | Target=${g.targetKpi}`
      ).join('\n')
  );

  if (
    q.includes('financial') ||
    q.includes('revenue') ||
    q.includes('profit') ||
    q.includes('margin') ||
    q.includes('client') ||
    q.includes('groww') ||
    q.includes('acquisition') ||
    q.includes('outperform')
  ) {
    chunks.push(
      'FINANCIAL & CLIENT METRICS:\n' +
        FINANCIAL_METRICS.map(
          (f) =>
            `- ${f.parameter} (${f.period}): Choice=${f.displayValues.choice}, Zerodha=${f.displayValues.zerodha}, Groww=${f.displayValues.groww}, Angel One=${f.displayValues.angelone}, Upstox=${f.displayValues.upstox}. Scope: ${f.scopeNote}`
        ).join('\n')
    );
  }

  if (
    q.includes('brokerage') ||
    q.includes('pricing') ||
    q.includes('fee') ||
    q.includes('mtf') ||
    q.includes('amc') ||
    q.includes('dp') ||
    q.includes('zerodha') ||
    q.includes('feature') ||
    q.includes('product') ||
    q.includes('api') ||
    q.includes('angel')
  ) {
    chunks.push(
      'PRICING & CHARGES:\n' +
        PRICING_PARAMETERS.map(
          (p) =>
            `- ${p.parameter} [${p.choiceStatus}]: Choice=${p.displayValues.choice}, Zerodha=${p.displayValues.zerodha}, Groww=${p.displayValues.groww}, Angel One=${p.displayValues.angelone}, Upstox=${p.displayValues.upstox}. Note: ${p.gapNote}`
        ).join('\n')
    );
    chunks.push(
      'PRODUCT FEATURES:\n' +
        PRODUCT_FEATURES.map(
          (pf) =>
            `- ${pf.feature} [${pf.choicePosition}]: Choice=${pf.details.choice}; Zerodha=${pf.details.zerodha}; Groww=${pf.details.groww}; Angel One=${pf.details.angelone}; Upstox=${pf.details.upstox}`
        ).join('\n')
    );
  }

  if (
    q.includes('cit') ||
    q.includes('geo') ||
    q.includes('branch') ||
    q.includes('expand') ||
    q.includes('state') ||
    q.includes('location') ||
    q.includes('angel')
  ) {
    chunks.push(
      'GEOGRAPHICAL FOOTPRINT:\n' +
        GEO_COMPARISON.map(
          (g) =>
            `- ${g.brokerId}: Model=${g.modelType}; Branches=${g.directBranches}; Partners=${g.partnerNetwork}; States=${g.statesCovered}`
        ).join('\n') +
        `\nVerified Choice Hubs (${CHOICE_VERIFIED_CITIES.length}): ${CHOICE_VERIFIED_CITIES.map((c) => `${c.city} (${c.state})`).join(', ')}` +
        '\nExpansion Opportunities:\n' +
        EXPANSION_OPPORTUNITIES.map(
          (e) => `- ${e.market} (${e.state}) [${e.evidenceTag}]: ${e.currentChoicePresence} | ${e.rationale}`
        ).join('\n') +
        '\nCity-level active customer counts: Insufficient Data (exchanges do not publish city-level customer counts per broker).'
    );
  }

  if (
    q.includes('experience') ||
    q.includes('review') ||
    q.includes('rating') ||
    q.includes('complaint') ||
    q.includes('retention') ||
    q.includes('upstox') ||
    q.includes('weakness')
  ) {
    chunks.push(
      'CUSTOMER EXPERIENCE & COMPLAINTS:\n' +
        CUSTOMER_METRICS.map(
          (cm) =>
            `- ${cm.brokerId}: PlayStore=${cm.playStoreRatingDisplay} (${cm.playStoreReviews}), Trustpilot=${cm.trustpilotRating ?? 'Insufficient Data'} (${cm.trustpilotReviews}), NSE FY25=${cm.nseComplaintsFY25 ?? 'Insufficient Data'} (${cm.nseComplaintRateFY25Pct ?? 'N/A'}%), NSE FY26=${cm.nseComplaintsFY26 ?? 'Insufficient Data'} (${cm.nseComplaintRateFY26Pct ?? 'N/A'}%)`
        ).join('\n') +
        '\nManually Curated Qualitative Themes (Secondary Research):\n' +
        CUSTOMER_SENTIMENT.map(
          (cs) => `- ${cs.brokerId}: Praised=[${cs.strengthsPraised.join('; ')}] | Complaints=[${cs.recurringComplaints.join('; ')}] | Learn=${cs.whatChoiceCanLearn}`
        ).join('\n')
    );
  }

  return chunks.join('\n\n');
}

/**
 * Calls the Netlify serverless Gemini analyst function, falling back cleanly
 * to the deterministic verified rule engine if GEMINI_API_KEY or network is unavailable.
 */
export async function queryChoiceAnalyst(question: string): Promise<AnalystStructuredResponse> {
  const context = retrieveVerifiedContext(question);
  let fallbackReason =
    'Live Gemini AI is temporarily unavailable. Showing verified project data analysis instead.';

  try {
    const res = await fetch('/.netlify/functions/analyst', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question, context }),
    });

    const payload = (await res.json()) as Partial<AnalystStructuredResponse> & {
      userMessage?: string;
      error?: string;
    };

    if (res.ok && payload && payload.choicePosition && Array.isArray(payload.supportingEvidence)) {
      return {
        ...(payload as AnalystStructuredResponse),
        engineMode: 'gemini-live',
      };
    }

    if (payload?.userMessage) {
      fallbackReason = payload.userMessage;
    } else if (payload?.error) {
      fallbackReason = `Live Gemini AI is temporarily unavailable. Showing verified project data analysis instead.`;
    }
  } catch {
    fallbackReason =
      'Live Gemini AI is temporarily unavailable. Showing verified project data analysis instead.';
  }

  const fallback = generateChoiceFirstAnalysis(question);
  return {
    ...fallback,
    engineMode: 'rule-fallback',
    fallbackReason,
  };
}

export function generateChoiceFirstAnalysis(query: string): AnalystStructuredResponse {
  const q = query.toLowerCase();

  // Explicit check for questions asking about unavailable / unverified data (e.g., city customer counts, FY25 standalone broking profit, employee headcounts)
  if (
    (q.includes('how many') && (q.includes('city') || q.includes('pune') || q.includes('mumbai') || q.includes('jaipur') || q.includes('delhi'))) ||
    (q.includes('standalone') && q.includes('fy25') && (q.includes('pat') || q.includes('profit'))) ||
    q.includes('employee') ||
    q.includes('headcount') ||
    q.includes('salary')
  ) {
    return {
      queryMatched: 'Insufficient Verified Data Check',
      engineMode: 'rule-fallback',
      choicePosition:
        'Insufficient verified data to answer this question directly from the project dataset.',
      competitorComparison: [
        {
          competitor: 'All Five Brokers',
          metric: 'Insufficient Data',
          comparisonNote:
            'NSE/SEBI do not publish city-wise active customer counts per broker, Choice Equity Broking FY25 standalone PAT is not separately tabulated in the verified dataset, and company headcount/salary data is not part of this benchmark.',
        },
      ],
      supportingEvidence: [
        'Verified NSE data provides national totals only (Choice: 240,022 in Mar 2025; 253,179 in Mar 2026) — Source: Chittorgarh / NSE Active Client Reports.',
        'Verified Choice standalone subsidiary disclosure covers FY24 only (₹349.47 Cr revenue, ₹89.12 Cr PBT); FY25 figures are Choice International Parent Consolidated (₹921.7 Cr revenue, ₹162.7 Cr PAT).',
      ],
      identifiedGap:
        'Public sources do not disclose city-level customer distributions or FY25 Choice Equity Broking standalone net profit.',
      recommendedAction:
        'Use Choice’s internal KYC pincode and subsidiary MIS reports to answer city-level customer or standalone unit-level questions before making decisions.',
      relevanceToChoice:
        'Avoids making expansion or budget decisions based on guesses or unverified estimates.',
      kpiToMeasure:
        `${TARGET_LABEL}Create an internal monthly city/pincode active-client and standalone broking P&L dashboard.`,
      dataCaveat:
        'Insufficient verified data to answer this specific question from public filings alone.',
    };
  }

  // 1. Zerodha / brokerage / pricing / MTF / AMC / DP / API (when not primarily about Groww/Angel/Upstox)
  if (
    q.includes('zerodha') ||
    q.includes('brokerage') ||
    q.includes('mtf') ||
    q.includes('amc') ||
    (!q.includes('groww') &&
      !q.includes('angel') &&
      !q.includes('upstox') &&
      (q.includes('pricing') || q.includes('loan') || q.includes('fee') || q.includes('api') || q.includes('cost')))
  ) {
    return {
      queryMatched: 'Choice vs Zerodha: Brokerage, MTF & Pricing Comparison',
      engineMode: 'rule-fallback',
      choicePosition:
        'Choice charges up to 0.20% on standard Equity Delivery plans (₹20/order on discount Intraday/F&O plans), ~18.00% p.a. MTF interest, ₹0 account opening, ₹200+GST yearly AMC (Year 2+), and ~₹10–15+GST DP sell charges.',
      competitorComparison: [
        {
          competitor: 'Zerodha',
          metric: '₹0 Delivery | ₹20 or 0.03% Intraday | ~14.60% MTF | ₹300 AMC',
          comparisonNote:
            'Zerodha is ₹200 cheaper on a ₹1,00,000 delivery buy (₹0 vs 0.20%) and 3.40 percentage points cheaper on MTF interest; Choice is cheaper on AMC (₹200 vs ₹300) and Free OpenAPI, while both offer ₹0 online individual opening and ~₹12.5–₹13 + GST DP sell charges.',
        },
        {
          competitor: 'Groww & Angel One',
          metric: '₹20 cap Delivery | ~14.95%–14.99% MTF',
          comparisonNote: 'Both cap equity delivery at ₹20/order and charge ~3 percentage points less MTF interest than Choice.',
        },
      ],
      supportingEvidence: [
        'On a ₹1,00,000 share delivery order, Choice’s 0.20% standard plan costs ₹200 vs ₹0 at Zerodha and ₹20 at Groww/Angel One/Upstox (Source: Chittorgarh Choice Broking Review).',
        'Choice’s 18.00% p.a. MTF rate (~0.049%/day) is +23.3% higher than Zerodha’s ~14.60% p.a. (Source: choiceindia.com/margin-trading-facility).',
        'MouthShut/Justdial reviews note customer frustration when relationship-manager plans bill per lot instead of flat per order.',
      ],
      identifiedGap:
        'Higher standard delivery brokerage (up to 0.20% vs ₹0) and higher MTF loan interest (+340 bps vs Zerodha), along with confusing plan tiers.',
      recommendedAction:
        'Offer a simple ₹0 or ₹20-capped equity delivery plan for self-serve Choice FinX users, introduce a ~14.9% MTF tier for active traders, and show exact fees before every trade.',
      relevanceToChoice:
        'Choice has over 10.86 Lakh demat accounts but only 2.40 Lakh active NSE clients in March 2025 (~22%). Lowering delivery and MTF fees removes a major reason price-sensitive customers leave for Zerodha.',
      kpiToMeasure:
        `${TARGET_LABEL}Grow self-serve delivery trading volume by +50% in 2 quarters and MTF funded book by +35% YoY.`,
    };
  }

  // 2. Groww customer acquisition
  if (q.includes('groww') || q.includes('acquisition') || q.includes('new users') || q.includes('beginners')) {
    return {
      queryMatched: 'Competing With Groww in Customer Acquisition',
      engineMode: 'rule-fallback',
      choicePosition:
        'Choice had 2.40 Lakh active NSE clients in March 2025 (0.49% market share; 2.53 Lakh in March 2026) out of >10.86 Lakh demat accounts, and a 4.1★ Play Store rating on Choice FinX.',
      competitorComparison: [
        {
          competitor: 'Groww',
          metric: '130.2 Lakh active clients (26.46% share) | +36.5% YoY | ₹0 Lifetime AMC | 4.8★',
          comparisonNote:
            'Groww serves 54.25x more active clients than Choice (-127.8L gap) and grew +11.6 percentage points faster in FY25 using a simple mutual fund-to-stock app.',
        },
        {
          competitor: 'Angel One',
          metric: '75.8 Lakh active clients (15.41% share) | 4.4★ across 1.97M reviews',
          comparisonNote: 'Shows that a broker with physical/partner roots can still grow fast on mobile.',
        },
      ],
      supportingEvidence: [
        'NSE March 2025 active clients: Groww ~130.2L vs Choice 2.40L out of ~4.92 Crore total NSE active clients (Source: Business Standard / Chittorgarh).',
        'Choice has >10.86 Lakh registered demat accounts and ₹5,577 Cr wealth AUM, yet only ~22% of demat accounts were NSE-active in March 2025.',
        'Groww charges ₹0 AMC forever, whereas Choice charges ₹200 + GST per year starting in Year 2 (Source: groww.in/pricing).',
      ],
      identifiedGap:
        'Lower mobile app rating (4.1★ vs 4.8★), Year-2 AMC fee for small mutual-fund investors, and low active conversion of existing demat sign-ups.',
      recommendedAction:
        'Create a simple 3-step Mutual Fund + SIP sign-up flow in Choice FinX, waive Year-2 AMC for active SIP customers, and give partners instant QR/digital sign-up links.',
      relevanceToChoice:
        'Choice already spends on 210+ offices and 67,000+ partners across 20–24 states. Converting existing sign-ups and partner referrals digitally lowers customer acquisition cost compared with paid ads.',
      kpiToMeasure:
        `${TARGET_LABEL}Lift active client ratio from ~22% to 40%+ and raise Choice FinX Play Store rating from 4.1★ to ≥4.5★.`,
    };
  }

  // 3. Angel One features / hybrid playbook
  if (q.includes('angel') && (q.includes('feature') || q.includes('consider') || q.includes('super') || q.includes('digital'))) {
    return {
      queryMatched: 'Features & Practices Choice Can Learn From Angel One',
      engineMode: 'rule-fallback',
      choicePosition:
        'Choice combines 210–220+ offices and 67,000+ CBAs with Choice FinX (4.1★, ~22.9K reviews), offering Free OpenAPI, Direct/Regular MFs, Insurance, NBFC loans, and research reports.',
      competitorComparison: [
        {
          competitor: 'Angel One',
          metric: '75.8L NSE active clients | ₹5,238 Cr FY25 Consol. Rev | 4.4★ (1.97M reviews) | 0.0159% FY26 complaints',
          comparisonNote:
            'Angel One combines 10,000+ Authorised Persons with a 4.4★ mobile app and earns 5.7x Choice International’s consolidated revenue with 31.6x Choice’s active clients.',
        },
        {
          competitor: 'Zerodha',
          metric: '0.0107% FY26 NSE complaint rate | Free Personal API / ₹500/mo Connect data API',
          comparisonNote:
            'Choice beats Zerodha’s ₹500/mo live-data Connect API and Groww’s ~₹499/mo Trade API on free REST/WebSocket access, showing Choice has useful features that need smoother app packaging.',
        },
      ],
      supportingEvidence: [
        'Angel One cut its NSE complaint rate nearly in half from 0.0265% (2,008 complaints in FY25) to 0.0159% (1,070 complaints in FY26) (Source: Chittorgarh).',
        'Angel One users praise ARQ rule-based advisory, smart/instant orders, and smooth all-in-one app navigation (4.4★ across 1.97M reviews).',
        'Choice’s FY26 NSE complaint rate is 0.1021% (265 / 259,584) and Choice FinX scores 4.1★.',
      ],
      identifiedGap:
        'App speed during busy market hours, automated advisory tools (like ARQ Prime), and fast self-serve support resolution lag behind Angel One.',
      recommendedAction:
        'Improve Choice FinX stability at market open, replace unclear sales calls with transparent rule-based app insights, and add automated in-app complaint tracking.',
      relevanceToChoice:
        'Angel One is Choice’s closest business-model peer. Note: Choice CBAs (multi-product) and Angel One APs (broking-focused) are not directly comparable, so partner conversion gains remain an illustrative hypothesis.',
      kpiToMeasure:
        `${TARGET_LABEL}Raise Choice FinX rating (4.1★ → ≥4.5★) and cut NSE complaint rate (0.1021% → <0.03%).`,
    };
  }

  // 4. Upstox customer experience
  if (q.includes('upstox') || (q.includes('customer experience') && !q.includes('retention'))) {
    return {
      queryMatched: 'Choice vs Upstox: Customer Experience & Ratings',
      engineMode: 'rule-fallback',
      choicePosition:
        'Choice FinX has a 4.1★ Play Store rating (~22.9K reviews, 10L+ downloads) and an NSE complaint rate of 0.1106% in FY25 (267 / 241,501) and 0.1021% in FY26 (265 / 259,584).',
      competitorComparison: [
        {
          competitor: 'Upstox',
          metric: '4.3★ Play Store (~501K reviews) | 0.0268% FY25 complaints → 0.0431% FY26',
          comparisonNote:
            'Upstox scores +0.2★ higher on Play Store and has a 2.4x–4.1x lower NSE complaint rate, though Upstox’s complaint ratio rose in FY26 as active clients declined.',
        },
        {
          competitor: 'Zerodha, Groww & Angel One',
          metric: 'Zerodha: 4.4★ (0.0107%) | Groww: 4.8★ (0.0113%) | Angel One: 4.4★ (0.0159% FY26)',
          comparisonNote: 'All three show stronger fee clarity and lower complaint rates than Choice and Upstox.',
        },
      ],
      supportingEvidence: [
        'Upstox users praise its F&O strategy chains and TradingView charts, while negative reviews cite unexpected AMC charges and peak crashes.',
        'Upstox’s NSE complaint rate increased from 0.0268% (735 / 2,747,330 in FY25) to 0.0431% (877 / 2,036,413 in FY26) (Source: Chittorgarh).',
        'Choice reviews praise multi-product access and quick KYC, while complaints focus on RM brokerage confusion and peak-hour app freezes (Source: MouthShut / Play Store).',
      ],
      identifiedGap:
        'Choice trails Upstox by 0.2★ on Play Store and has a higher formal NSE complaint rate (0.1021% vs 0.0431%).',
      recommendedAction:
        'Add Upstox-style clean option-chain tools and fix peak-hour app freezes in Choice FinX while guaranteeing clear, zero-surprise fee breakdowns.',
      relevanceToChoice:
        'Fixing Choice FinX reliability and fee clarity protects customer retention and avoids the billing-related churn seen in Upstox’s FY26 active client drop.',
      kpiToMeasure:
        `${TARGET_LABEL}Play Store rating ≥4.5★ and NSE complaint rate <0.03%.`,
      dataCaveat:
        'Public Play Store and Trustpilot reviews (Upstox 1.6★ on ~41 Trustpilot reviews; Choice Insufficient Data on Trustpilot) suffer from self-selection bias and do not represent all customers.',
    };
  }

  // 5. Financial performance
  if (q.includes('financial') || q.includes('revenue') || q.includes('profit') || q.includes('margin') || q.includes('outperforming')) {
    return {
      queryMatched: 'Financial Performance: Choice Group vs Competitors',
      engineMode: 'rule-fallback',
      choicePosition:
        'Choice International Ltd. (Parent Consolidated) reported FY25 revenue of ₹921.7 Cr (+21.4% YoY from ₹759.3 Cr), EBITDA ₹295.9 Cr (32.1% margin), and PAT ₹162.7 Cr (17.65% margin). Broking & Distribution is ~62% of group revenue; Choice Equity Broking standalone FY24 was ₹349.47 Cr revenue and ₹89.12 Cr PBT (FY25 standalone not separately tabulated).',
      competitorComparison: [
        {
          competitor: 'Zerodha',
          metric: 'FY25 Rev ~₹8,809 Cr | PAT ~₹4,231 Cr | Net Margin 48.03%',
          comparisonNote: 'Earns 9.6x Choice International’s consolidated revenue and 26.0x its consolidated profit.',
        },
        {
          competitor: 'Angel One (Consolidated)',
          metric: 'FY25 Rev ₹5,238 Cr (+22.6%) | PAT ₹1,172 Cr | Net Margin 22.37%',
          comparisonNote: 'Earns 5.7x Choice International’s revenue and 7.2x its profit with a +4.72 pp higher margin.',
        },
        {
          competitor: 'Groww (Consolidated)',
          metric: 'FY25 Rev ~₹4,056 Cr (+29.0%) | PAT ~₹1,819 Cr | Net Margin 44.85%',
          comparisonNote: 'Earns 4.4x Choice International’s revenue and 11.2x its profit.',
        },
        {
          competitor: 'Upstox (Consolidated)',
          metric: 'FY25 Total Income ~₹1,208 Cr | PAT ~₹215 Cr | Margin 17.80%',
          comparisonNote:
            'Upstox earned both higher income (+₹286 Cr) and higher net profit (₹215 Cr vs ₹162.7 Cr) than Choice International Consolidated, though business scopes differ (online broking vs multi-vertical group).',
        },
      ],
      supportingEvidence: [
        'Verified FY24 & FY25 disclosures (NSE, Trendlyne, Equitymaster, Datafin, Entrackr).',
        'Choice International’s mix of Broking (62%), NBFC (~12%), Wealth AUM (₹5,577 Cr), and Insurance (₹93 Cr) supported +21.4% group growth in FY25.',
      ],
      identifiedGap:
        'Choice is 4.4x–9.6x smaller in revenue than Groww, Angel One, and Zerodha, and trails Angel One by 4.72 percentage points in net profit margin.',
      recommendedAction:
        'Grow online self-serve broking, margin funding (MTF), and wealth sales using Choice’s existing offices and tech setup so revenue grows faster than branch costs.',
      relevanceToChoice:
        'Digital customer monetization lifts net profit margins toward Angel One’s 22.37% without requiring proportional branch expenses.',
      kpiToMeasure:
        `${TARGET_LABEL}Grow Broking & Distribution revenue >25% YoY and lift consolidated PAT margin from 17.65% toward 22%+.`,
      dataCaveat:
        'Important Comparison Note: Choice ₹921.7 Cr / ₹162.7 Cr is for the full Choice International parent group (multiple financial businesses), not standalone stockbroking.',
    };
  }

  // 6. Biggest weaknesses
  if (q.includes('weakness') || q.includes('losing') || q.includes('gap') || q.includes('behind')) {
    return {
      queryMatched: "Choice Equity Broking's Biggest Competitive Weaknesses",
      engineMode: 'rule-fallback',
      choicePosition:
        'Choice holds 0.49% NSE active share (2.40L in Mar 2025), a 4.1★ Choice FinX Play Store rating, a 0.1021% FY26 NSE complaint rate, 0.20% standard delivery brokerage, and ~18.00% MTF interest.',
      competitorComparison: [
        {
          competitor: 'Groww & Angel One (Scale & App UX)',
          metric: 'Groww 4.8★ (26.46% share) & Angel One 4.4★ (15.41% NSE Share)',
          comparisonNote: 'Choice trails by -0.3★ to -0.7★ in app rating and -14.9 to -26.0 percentage points in NSE active share.',
        },
        {
          competitor: 'Zerodha (Pricing & Trust)',
          metric: '₹0 Delivery | 14.60% MTF | 0.0107% FY26 NSE Complaints',
          comparisonNote: 'Choice’s complaint rate is 9.5x higher and MTF interest is +3.40 percentage points higher.',
        },
      ],
      supportingEvidence: [
        'NSE Mar 2025 data: >10.86L demat accounts vs 2.40L active clients (~22% active).',
        'Chittorgarh NSE complaints: Choice 0.1106% (FY25) & 0.1021% (FY26) vs Zerodha 0.0107% & Angel One 0.0159% (FY26).',
        'MouthShut/Justdial and Play Store reviews highlight per-lot vs per-order fee confusion and morning app freezes.',
      ],
      identifiedGap:
        'Four linked gaps: (1) App stability (4.1★ vs 4.8★ Groww), (2) High complaint rate & fee confusion (0.1021%), (3) Costlier delivery (0.20%) & MTF (18%) rates, and (4) Low demat-to-active conversion (0.49% share).',
      recommendedAction:
        'Fix FinX morning-open stability, show exact fees before every order, audit RM sales calls, and introduce a competitive ₹0/₹20 delivery and ~14.9% MTF tier.',
      relevanceToChoice:
        'Choice already pays for branches, staff, and partners; removing these 4 friction points unlocks growth from customers who already know or signed up with Choice.',
      kpiToMeasure:
        `${TARGET_LABEL}NSE complaint rate <0.03%, Play Store rating ≥4.5★, and 5.0L+ NSE active clients.`,
    };
  }

  // 7. Geography / Cities vs Angel One
  if (q.includes('cit') || q.includes('geo') || q.includes('branch') || q.includes('expand') || q.includes('state') || q.includes('location')) {
    return {
      queryMatched: 'Geographical Presence & Expansion Strategy',
      engineMode: 'rule-fallback',
      choicePosition:
        'Choice operates 210–220+ offices (70+ direct broking branches) and 67,000+ CBAs across 20–24 states, with 17 verified major city branch hubs across West, North, South, East, and Central India.',
      competitorComparison: [
        {
          competitor: 'Angel One',
          metric: '10,000+ Authorised Persons across 1,000+ cities',
          comparisonNote:
            'Angel One reaches 1,000+ cities via broking APs alongside a 4.4★ app. Note: Choice CBAs (multi-product) and Angel One APs (broking-focused) are not directly comparable.',
        },
        {
          competitor: 'Zerodha & Groww',
          metric: '0 retail branches (Bengaluru HQ only)',
          comparisonNote: 'Choice has a clear physical advantage in Tier II–VI towns for customers who want in-person support.',
        },
      ],
      supportingEvidence: [
        'Showcased Choice branch directory covers 17 major hubs (Mumbai, Pune, Nagpur, Ahmedabad, Surat, Jaipur, Udaipur, Kota, Delhi NCR, Lucknow, Indore, Kolkata, Patna, Bengaluru, Hyderabad, Chennai, Kochi), and choiceindia.com/contact-us also lists Tier-2 offices including Coimbatore, Madurai, Bhubaneswar, Guwahati, Ranchi, Chandigarh, and Ludhiana.',
        'Verified Angel One disclosures report 10,000+ APs across 1,000+ cities.',
      ],
      identifiedGap:
        'Choice already has wide geographic reach (210+ offices across 20–24 states), so the main gap is converting regional awareness into FinX active broking clients rather than lacking physical cities.',
      recommendedAction:
        'Equip existing branches and CBAs across 20–24 states with digital FinX onboarding tools first, and verify any unserved Tier-2/3 districts using Choice’s internal KYC pincode data before adding new offices.',
      relevanceToChoice:
        'Avoids high branch setup costs while making better use of Choice’s existing 20–24 state footprint.',
      kpiToMeasure:
        `${TARGET_LABEL}Double active broking clients onboarded through existing partner channels in 12 months.`,
      dataCaveat:
        'Insufficient Data on city-wise customer counts: NSE and SEBI do not publish city-by-city customer distributions per broker. Expansion cities are hypotheses requiring internal pincode validation.',
    };
  }

  // 8. Customer retention / strategy
  if (
    q.includes('retention') ||
    q.includes('churn') ||
    q.includes('priority') ||
    q.includes('strategy') ||
    q.includes('next') ||
    q.includes('improve') ||
    q.includes('choice')
  ) {
    return {
      queryMatched: 'Strategic Priorities to Improve Choice Customer Retention',
      engineMode: 'rule-fallback',
      choicePosition:
        'Choice had 2.40L NSE active clients in Mar 2025 (2.53L in Mar 2026; 0.49% share) out of >10.86L demat accounts, ₹921.7 Cr consolidated FY25 revenue, ₹162.7 Cr consolidated PAT, a 4.1★ app rating, and a 0.1021% FY26 NSE complaint rate.',
      competitorComparison: [
        {
          competitor: 'Zerodha',
          metric: '0.0107% FY26 Complaints | ₹0 Delivery | ~14.60% MTF | 4.4★',
          comparisonNote: 'Benchmark for fee transparency, app stability, and low complaints.',
        },
        {
          competitor: 'Angel One',
          metric: '4.4★ App (1.97M reviews) | 0.0159% FY26 Complaints | 75.8L Active Clients',
          comparisonNote: 'Benchmark for upgrading a traditional broker into a high-retention digital platform.',
        },
        {
          competitor: 'Groww',
          metric: '130.2L Active Clients | ₹0 Lifetime AMC | 4.8★ | 0.0113% FY26 Complaints',
          comparisonNote: 'Benchmark for simple beginner onboarding and Mutual Fund-to-stock retention.',
        },
        {
          competitor: 'Upstox',
          metric: '4.3★ App | 0.0431% FY26 Complaints | ₹1,208 Cr Rev | ₹215 Cr PAT',
          comparisonNote: 'Shows that billing disputes and glitches hurt retention even with a 4.3★ average rating.',
        },
      ],
      supportingEvidence: [
        'Choice’s FY26 NSE complaint rate (0.1021%) is 6.4x–9.5x higher than Angel One (0.0159%), Groww (0.0113%), and Zerodha (0.0107%).',
        'Only ~22% of Choice’s >10.86L demat accounts traded on NSE in FY25.',
        'User reviews cite per-lot vs per-order fee surprises and peak-hour FinX lag.',
      ],
      identifiedGap:
        'Early customer drop-off driven by billing misunderstandings, 4.1★ app freezes, and costlier 0.20% delivery / 18% MTF pricing.',
      recommendedAction:
        'Fix FinX morning-open freezes, show exact brokerage fees before every trade, audit sales calls, offer a ₹0/₹20 delivery and ~14.9% MTF tier, and simplify Direct MF + SIP onboarding.',
      relevanceToChoice:
        'Choice already holds >10.86L demat accounts. Retaining and activating more of these existing accounts grows active traders without paying high new-user ad costs.',
      kpiToMeasure:
        `${TARGET_LABEL}Active ratio ~22% → 40%+, NSE complaint rate <0.03%, Play Store rating ≥4.5★.`,
    };
  }

  // Fallback for completely out-of-scope questions
  return {
    queryMatched: 'Insufficient Verified Data for Custom Query',
    engineMode: 'rule-fallback',
    choicePosition:
      'Insufficient verified data to answer this question directly from the Choice Competitive Intelligence dataset.',
    competitorComparison: [
      {
        competitor: 'Available Dataset Scope',
        metric: 'FY24–Mar 2026 Verified Data',
        comparisonNote:
          'This platform covers verified FY24–FY25 financials, Mar 2024–Mar 2026 NSE active clients, published pricing/MTF, product features, 17 verified Choice branch hubs, Play Store/Trustpilot ratings, and FY25–FY26 NSE complaints.',
      },
    ],
    supportingEvidence: [
      'Try asking about Zerodha brokerage, Groww customer acquisition, Angel One features/cities, Upstox customer experience, FY25 financial performance, Choice weaknesses, or customer retention.',
    ],
    identifiedGap: 'Insufficient verified data in the local knowledge base for the specific topic requested.',
    recommendedAction:
      'Try asking about Choice’s revenue, brokerage fees, MTF loan rates, app features, branches, app ratings, or NSE complaints.',
    relevanceToChoice:
      'Strictly refuses to invent missing numbers or unsupported claims.',
    kpiToMeasure:
      `${TARGET_LABEL}Use verified internal Choice MIS data when evaluating questions outside public filings.`,
    dataCaveat: 'Insufficient verified data to answer this question without guessing.',
  };
}
