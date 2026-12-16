import React from 'react';
import { SectionHeader } from '../components/SectionHeader';

const ROADMAP = [
  {
    priority: 'Priority 1 · App Stability & Trust',
    action: 'Fix Choice FinX Freezes & Make Fees Clear',
    problem: 'Choice FinX scores 4.1★ (vs 4.8★ Groww, 4.4★ Zerodha/Angel One) and has a 0.1021% FY26 NSE complaint rate (6.4x–9.5x higher than Angel One, Groww, and Zerodha).',
    evidence: 'Play Store (~22.9K reviews) mentions morning market-open freezes; Choiceindia/MouthShut & Chittorgarh data highlight per-lot (₹25/lot Options) vs per-order fee confusion (265 complaints on 259,584 clients in FY26).',
    execution: [
      'Fix 9:15–9:30 AM order-book delays and app freezes.',
      'Show the exact brokerage fee on screen before a customer places an order.',
      'Review sales call scripts and add automated in-app complaint tracking.',
    ],
    kpi: 'App rating 4.1★ → ≥4.5★ · NSE complaint rate 0.1021% → <0.03%',
  },
  {
    priority: 'Priority 2 · Competitive Pricing',
    action: 'Simplify Equity Delivery & Lower MTF Loan Rates',
    problem: 'Standard 0.20% delivery fees and ~18.00% MTF interest cost more than leading discount apps.',
    evidence: 'On a ₹1,00,000 delivery order: Choice ₹200 vs Zerodha ₹0 and Groww/Angel One/Upstox ₹20 cap; Choice 18.00% MTF is +3.01 to +3.40 percentage points above Zerodha (14.60%), Groww (14.95%), and Angel One (14.99%).',
    execution: [
      'Offer a simple ₹0 or ₹20-capped equity delivery plan for online Choice FinX users.',
      'Launch a ~14.9% MTF interest tier for active traders and larger balances.',
      'Highlight Choice’s ₹200 AMC and lower DP sell fees (~₹10–15 + GST vs ₹20 at Groww/Angel/Upstox) on sign-up pages.',
    ],
    kpi: 'Self-serve delivery volume +50% · MTF funded book +35% YoY',
  },
  {
    priority: 'Priority 3 · Customer Activation',
    action: 'Help Dormant Demat Holders & Partners Use Choice FinX',
    problem: 'Choice holds 0.49% NSE active share (2.40L active in Mar 2025) even though >10.86L people have opened demat accounts.',
    evidence: 'Only ~22% of Choice’s 10.86L+ demat accounts traded on NSE in FY25. (Note: Comparing Choice CBAs vs Angel One APs is an illustrative hypothesis, not directly comparable.)',
    execution: [
      'Give existing partners across 20–24 states instant digital FinX onboarding links.',
      'Build a simple 3-step Mutual Fund + SIP sign-up flow to match Groww’s easy onboarding.',
      'Promote Choice’s already-free OpenAPI to algo and options traders.',
    ],
    kpi: 'Active ratio ~22% → 40%+ · Reach 5.0L+ NSE active clients in 18 months',
  },
  {
    priority: 'Priority 4 · Smart Geographical Growth',
    action: 'Use Existing Tier-2 Offices & Pincode Data Before Opening New Branches',
    problem: 'Choice already spans 20–24 states (210+ offices), yet active client share is 0.49% and city-level customer counts are not publicly available.',
    evidence: 'Directory highlights 17 major hubs while choiceindia.com/contact-us also lists offices in Tier-2 cities like Coimbatore, Bhubaneswar, Guwahati, Chandigarh & Ludhiana; NSE/SEBI do not publish city-by-city client counts.',
    execution: [
      'Use Choice’s internal KYC pincode data alongside SEBI state-level investor reports to see which existing Tier-2 branches are under-activated.',
      'Equip existing local offices and partners with FinX digital onboarding before spending capital on new physical branches.',
    ],
    kpi: 'Double active broking clients via existing partner channels · Higher online revenue share',
  },
];

export const RecommendationsSection: React.FC = () => {
  return (
    <section id="sec-recommendations" className="scroll-mt-20 lg:scroll-mt-8 space-y-6">
      <SectionHeader
        number="10"
        title="Strategic Recommendations"
        subtitle="Four practical priorities for Choice Equity Broking—each linking the problem, verified evidence, clear steps, and target KPIs."
      />

      <div className="grid gap-4 md:grid-cols-2">
        {ROADMAP.map((item) => (
          <div key={item.priority} className="rounded-lg border border-slate-200 bg-white p-5 flex flex-col justify-between">
            <div className="space-y-3">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-blue-700">
                  {item.priority}
                </div>
                <h3 className="mt-0.5 text-sm font-bold text-slate-900">{item.action}</h3>
              </div>
              <div className="space-y-1.5 text-xs leading-relaxed text-slate-700">
                <p><strong className="text-slate-900">Problem:</strong> {item.problem}</p>
                <p><strong className="text-slate-900">Evidence:</strong> {item.evidence}</p>
              </div>
              <div>
                <div className="text-[11px] font-bold uppercase text-slate-500">Action Plan</div>
                <ul className="mt-1 space-y-1 text-xs text-slate-700">
                  {item.execution.map((step, i) => (
                    <li key={i}>• {step}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-4 rounded border border-emerald-200 bg-emerald-50/40 px-3 py-2.5 text-xs text-emerald-950 space-y-1">
              <div className="font-semibold">{item.kpi}</div>
              <div className="text-[10px] text-emerald-800">
                Proposed management target — illustrative strategic objective, not an actual result or guaranteed forecast.
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
