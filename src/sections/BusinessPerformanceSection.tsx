import React, { useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { FINANCIAL_METRICS } from '../data/verifiedData';
import { SectionHeader } from '../components/SectionHeader';
import { SectionInsights } from '../components/SectionInsights';
import { ComparativeMatrixTable } from '../components/ComparativeMatrixTable';
import { CollapsibleDetail } from '../components/CollapsibleDetail';

const activeClientChartData = [
  { name: 'Choice', clients: 2.4, fill: '#1D4ED8' },
  { name: 'Upstox', clients: 27.5, fill: '#64748B' },
  { name: 'Angel One', clients: 75.8, fill: '#94A3B8' },
  { name: 'Zerodha', clients: 78.8, fill: '#94A3B8' },
  { name: 'Groww', clients: 130.2, fill: '#059669' },
];

const revenueChartData = [
  { name: 'Choice*', rev: 921.7, fill: '#1D4ED8' },
  { name: 'Upstox', rev: 1208, fill: '#64748B' },
  { name: 'Groww', rev: 4056, fill: '#94A3B8' },
  { name: 'Angel One', rev: 5238, fill: '#94A3B8' },
  { name: 'Zerodha', rev: 8809, fill: '#059669' },
];

const marginGrowthData = [
  { name: 'Choice*', patMargin: 17.65, revGrowth: 21.39, clientGrowth: 24.89 },
  { name: 'Zerodha', patMargin: 48.03, revGrowth: 5.88, clientGrowth: 8.09 },
  { name: 'Groww', patMargin: 44.85, revGrowth: 28.97, clientGrowth: 36.48 },
  { name: 'Angel One', patMargin: 22.37, revGrowth: 22.61, clientGrowth: 24.06 },
  { name: 'Upstox', patMargin: 17.8, revGrowth: -7.86, clientGrowth: 9.13 },
];

const marketShareData = [
  { name: 'Choice', share: 0.49, fill: '#1D4ED8' },
  { name: 'Upstox', share: 5.59, fill: '#64748B' },
  { name: 'Angel One', share: 15.41, fill: '#94A3B8' },
  { name: 'Zerodha', share: 16.02, fill: '#94A3B8' },
  { name: 'Groww', share: 26.46, fill: '#059669' },
];

export const BusinessPerformanceSection: React.FC = () => {
  const [filterCategory, setFilterCategory] = useState<'All' | 'Financials' | 'Clients & Scale'>('All');

  const filteredMetrics =
    filterCategory === 'All'
      ? FINANCIAL_METRICS
      : FINANCIAL_METRICS.filter((m) => m.category === filterCategory);

  return (
    <section id="sec-performance" className="scroll-mt-20 lg:scroll-mt-8 space-y-6">
      <SectionHeader
        number="03"
        title="Business Performance Comparison"
        subtitle="FY24–FY25 revenue, profit, margins, active customers (Mar 2024–Mar 2026), and market share across all five companies."
      />

      {/* Accounting Scope Notice Near Financial Figures */}
      <div className="flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50/70 p-3.5 text-xs text-amber-950">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
        <div>
          <strong>Important Comparison Note:</strong> Choice FY25 revenue (<strong>₹921.7 Cr</strong>) and net profit (<strong>₹162.7 Cr</strong>) are for the full{' '}
          <strong>Choice International parent group</strong> (broking ~62%, lending ~12%, and advisory), not standalone stockbroking (FY24 Choice Equity Broking standalone earned ₹349.47 Cr revenue and ₹89.12 Cr pre-tax profit). Choice NSE March active clients: <strong>1.92L (Mar 24) → 2.40L (Mar 25) → 2.53L (Mar 26)</strong>.
        </div>
      </div>

      {/* Priority 6: Four Essential Charts First */}
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <h3 className="text-sm font-bold text-slate-900">NSE Active Clients (March 2025, Lakhs)</h3>
          <p className="mb-3 text-xs text-slate-500">Total NSE active base: ~492 Lakh. Choice at 2.40L (240,022).</p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={activeClientChartData} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#334155' }} />
                <YAxis tick={{ fontSize: 11, fill: '#64748B' }} unit="L" />
                <Tooltip formatter={(v: number) => [`${v.toFixed(2)} Lakh`, 'Active Clients']} />
                <Bar dataKey="clients" radius={[4, 4, 0, 0]}>
                  {activeClientChartData.map((e, i) => (
                    <Cell key={i} fill={e.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <h3 className="text-sm font-bold text-slate-900">FY25 Revenue Scale (₹ Crore)</h3>
          <p className="mb-3 text-xs text-slate-500">*Choice shown at Parent Consolidated level (see scope warning above).</p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueChartData} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#334155' }} />
                <YAxis tick={{ fontSize: 11, fill: '#64748B' }} />
                <Tooltip formatter={(v: number) => [`₹${v.toLocaleString('en-IN')} Cr`, 'FY25 Revenue']} />
                <Bar dataKey="rev" radius={[4, 4, 0, 0]}>
                  {revenueChartData.map((e, i) => (
                    <Cell key={i} fill={e.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <h3 className="text-sm font-bold text-slate-900">Margin &amp; Growth Profile (%)</h3>
          <p className="mb-3 text-xs text-slate-500">FY25 Net Margin %, YoY Revenue Growth %, and Mar 24→25 Client Growth %.</p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={marginGrowthData} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#334155' }} />
                <YAxis tick={{ fontSize: 11, fill: '#64748B' }} unit="%" />
                <Tooltip formatter={(v: number) => `${v.toFixed(1)}%`} />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Bar dataKey="patMargin" name="Net Margin %" fill="#1D4ED8" radius={[3, 3, 0, 0]} />
                <Bar dataKey="revGrowth" name="Rev Growth %" fill="#059669" radius={[3, 3, 0, 0]} />
                <Bar dataKey="clientGrowth" name="Client Growth %" fill="#64748B" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <h3 className="text-sm font-bold text-slate-900">NSE Active Client Market Share (Mar 2025, %)</h3>
          <p className="mb-3 text-xs text-slate-500">Share of ~4.92 Crore total NSE active clients.</p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={marketShareData} layout="vertical" margin={{ top: 8, right: 20, left: 15, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis type="number" unit="%" tick={{ fontSize: 11, fill: '#64748B' }} />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 12, fill: '#334155' }} width={70} />
                <Tooltip formatter={(v: number) => [`${v.toFixed(2)}%`, 'NSE Market Share']} />
                <Bar dataKey="share" radius={[0, 4, 4, 0]}>
                  {marketShareData.map((e, i) => (
                    <Cell key={i} fill={e.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Priority 6: Detailed Financial Table Collapsed by Default */}
      <CollapsibleDetail
        title="View Full Financial & Active Client Table (With Data Sources)"
        subtitle="Includes FY24/FY25 revenue, profit, growth, margins, active clients, market share, and entity scope notes"
        defaultOpen={false}
      >
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-2.5">
          <span className="text-xs font-semibold text-slate-600">Filter Metrics:</span>
          <div className="flex gap-1">
            {(['All', 'Financials', 'Clients & Scale'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`rounded px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                  filterCategory === cat ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
        <ComparativeMatrixTable metrics={filteredMetrics} />
      </CollapsibleDetail>

      <SectionInsights
        findings={[
          'Choice International Consolidated PAT (₹162.7 Cr) is below Upstox’s consolidated PAT (₹215 Cr on ₹1,208 Cr total income), and the two reflect different business scopes (multi-vertical group vs online broking).',
          'Choice NSE active client growth (+24.89% in FY25) was faster than Zerodha (+8.09%) and Upstox (+9.13%), and matched Angel One (+24.06%).',
          'Having multiple services (Broking 62%, NBFC ~12%, Wealth AUM ₹5,577 Cr, Insurance ₹93 Cr) helped Choice International grow revenue +21.4% in FY25.',
          'Only ~22% of Choice’s 10.86L+ demat accounts traded on NSE in Mar 2025 (2.40L), leaving ~8.4L inactive accounts.',
        ]}
        competitiveGap="0.49% NSE active share vs Angel One at 15.41% (75.8L active) and 22.37% net margin (-4.72 percentage points behind Angel One on consolidated margin)."
        recommendation="Help Choice's inactive ~8.4L demat holders start trading via FinX so revenue grows faster without adding new branch costs."
      />
    </section>
  );
};
