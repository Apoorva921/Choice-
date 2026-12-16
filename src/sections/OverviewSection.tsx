import React from 'react';
import { BROKERS, CUSTOMER_METRICS, GAP_ANALYSIS_ITEMS } from '../data/verifiedData';
import { SectionHeader } from '../components/SectionHeader';
import { ChoiceStatusBadge } from '../components/ChoiceStatusBadge';

export const OverviewSection: React.FC = () => {
  const leadingCount = GAP_ANALYSIS_ITEMS.filter(
    (g) => g.classification === 'Competitive Leader' || g.classification === 'Competitive'
  ).length;
  const gapCount = GAP_ANALYSIS_ITEMS.filter(
    (g) => g.classification === 'Significant Gap' || g.classification === 'Needs Improvement'
  ).length;
  const insufficientCount = GAP_ANALYSIS_ITEMS.filter(
    (g) => g.classification === 'Insufficient Data'
  ).length;

  return (
    <div className="space-y-12">
      {/* 01. PROJECT OVERVIEW */}
      <section id="sec-overview" className="scroll-mt-20 lg:scroll-mt-8 space-y-6">
        <SectionHeader
          number="01"
          title="Project Overview"
          subtitle="How Choice Equity Broking compares with Zerodha, Groww, Angel One, and Upstox using verified public data (FY24–Mar 2026)."
        />

        {/* 4 Concise Benchmark KPIs */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <div className="text-xs font-medium text-slate-500">NSE Active Clients (Mar 2025)</div>
            <div className="mt-1.5 flex items-baseline justify-between gap-2">
              <span className="font-mono-num text-2xl font-bold text-slate-900">2.40 Lakh</span>
              <ChoiceStatusBadge status="Significant Gap" />
            </div>
            <div className="mt-1 text-xs text-slate-500">0.49% NSE share (2.53L in Mar 26)</div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <div className="text-xs font-medium text-slate-500">Consolidated Revenue (FY25)</div>
            <div className="mt-1.5 flex items-baseline justify-between gap-2">
              <span className="font-mono-num text-2xl font-bold text-slate-900">₹921.7 Cr</span>
              <ChoiceStatusBadge status="Competitive" />
            </div>
            <div className="mt-1 text-xs text-slate-500">+21.4% YoY · PAT ₹162.7 Cr</div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <div className="text-xs font-medium text-slate-500">Play Store / NSE Complaints</div>
            <div className="mt-1.5 flex items-baseline justify-between gap-2">
              <span className="font-mono-num text-2xl font-bold text-slate-900">4.1 ★ / 0.10%</span>
              <ChoiceStatusBadge status="Needs Improvement" />
            </div>
            <div className="mt-1 text-xs text-slate-500">vs 4.8★ Groww &amp; 0.011% Zerodha</div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <div className="text-xs font-medium text-slate-500">Physical &amp; Partner Footprint</div>
            <div className="mt-1.5 flex items-baseline justify-between gap-2">
              <span className="font-mono-num text-2xl font-bold text-slate-900">210+ / 67K+</span>
              <ChoiceStatusBadge status="Competitive" />
            </div>
            <div className="mt-1 text-xs text-slate-500">Offices &amp; CBAs across 20–24 states</div>
          </div>
        </div>

        {/* High-Level Scorecard Summary */}
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-emerald-200 bg-emerald-50/30 p-5">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-800">
              Where Choice Leads / Competes ({leadingCount} Tracked Areas)
            </div>
            <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-700">
              <li>• Free trading APIs (OpenAPI) vs paid monthly data/trading API plans at Groww (~₹499/mo) and Zerodha (₹500/mo Connect).</li>
              <li>• Lower DP sell fees (~₹10–15 + GST) vs ₹20 at Groww/Angel One/Upstox, and ₹200/yr AMC vs ₹300 at Zerodha &amp; Upstox.</li>
              <li>• +24.9% active client growth (Mar 24→25) outpaced Zerodha (+8.1%) and Upstox (+9.1%).</li>
              <li>• Diversified income (broking 62%, lending ~12%, wealth AUM ₹5,577 Cr, insurance ₹93 Cr) lifted Choice International FY25 revenue +21.4% to ₹921.7 Cr (PAT ₹162.7 Cr).</li>
            </ul>
          </div>

          <div className="rounded-lg border border-rose-200 bg-rose-50/30 p-5">
            <div className="text-xs font-bold uppercase tracking-wider text-rose-800">
              Where Choice Falls Behind ({gapCount} Tracked Areas · {insufficientCount} Insufficient Data)
            </div>
            <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-700">
              <li>• 0.49% NSE share (2.40L active) vs Groww (26.46%), Zerodha (16.02%), Angel One (15.41%).</li>
              <li>• Up to 0.20% delivery brokerage vs ₹0 (Zerodha) &amp; ₹20 cap (Groww/Angel One/Upstox).</li>
              <li>• ~18.00% MTF interest vs 14.60%–14.99% at Zerodha, Groww &amp; Angel One (+301–340 bps gap).</li>
              <li>• 4.1★ FinX Play Store rating (vs 4.8★ Groww, 4.4★ Zerodha &amp; Angel One) and 0.1021% FY26 NSE complaint rate (6.4x–9.5x higher than Angel One &amp; Zerodha).</li>
            </ul>
          </div>
        </div>
      </section>

      <hr className="border-slate-200" />

      {/* 02. COMPANY AND COMPETITOR OVERVIEW */}
      <section id="sec-competitors" className="scroll-mt-20 lg:scroll-mt-8 space-y-6">
        <SectionHeader
          number="02"
          title="Company and Competitor Overview"
          subtitle="How Choice and its four main stockbroking competitors operate and compete."
        />

        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-500 uppercase">
                <th className="px-4 py-3 min-w-[165px]">Broker</th>
                <th className="px-4 py-3 min-w-[210px]">Business Model</th>
                <th className="px-4 py-3 min-w-[130px]">HQ / Main App</th>
                <th className="px-4 py-3 min-w-[110px]">Play Store</th>
                <th className="px-4 py-3 min-w-[260px]">Market Position</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {Object.values(BROKERS).map((b) => {
                const cust = CUSTOMER_METRICS.find((c) => c.brokerId === b.id);
                return (
                  <tr key={b.id} className={b.isBenchmark ? 'bg-blue-50/40' : 'hover:bg-slate-50/60'}>
                    <td className="px-4 py-3.5 align-top">
                      <div className="font-bold text-slate-900">
                        {b.name}
                        {b.isBenchmark && (
                          <span className="ml-1.5 rounded bg-blue-700 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                            Benchmark
                          </span>
                        )}
                      </div>
                      <div className="mt-0.5 text-[11px] text-slate-500">{b.legalEntity}</div>
                    </td>
                    <td className="px-4 py-3.5 align-top text-slate-700">{b.businessModel}</td>
                    <td className="px-4 py-3.5 align-top text-slate-700">
                      <div className="font-medium text-slate-900">{b.flagshipApp}</div>
                      <div className="text-[11px] text-slate-500">{b.headquarters} · Est. {b.foundedYear}</div>
                    </td>
                    <td className="px-4 py-3.5 align-top font-mono-num font-semibold text-slate-900">
                      {cust?.playStoreRatingDisplay}
                    </td>
                    <td className="px-4 py-3.5 align-top text-slate-700 leading-relaxed">{b.summary}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
