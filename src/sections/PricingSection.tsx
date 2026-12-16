import React, { useMemo, useState } from 'react';
import { BROKERS, PRICING_PARAMETERS } from '../data/verifiedData';
import { BrokerId } from '../data/types';
import { compareChoiceVsCompetitor } from '../utils/comparison';
import { ChoiceStatusBadge } from '../components/ChoiceStatusBadge';
import { SectionHeader } from '../components/SectionHeader';
import { SectionInsights } from '../components/SectionInsights';

const PEERS: BrokerId[] = ['zerodha', 'groww', 'angelone', 'upstox'];

export const PricingSection: React.FC = () => {
  const [simTab, setSimTab] = useState<'brokerage' | 'mtf'>('brokerage');
  const [selectedPeer, setSelectedPeer] = useState<BrokerId>('zerodha');
  const [tradeAmount, setTradeAmount] = useState<number>(100000);
  const [segment, setSegment] = useState<'delivery' | 'intraday' | 'fo'>('delivery');
  const [mtfAmount, setMtfAmount] = useState<number>(200000);
  const [mtfDays, setMtfDays] = useState<number>(30);

  const brokerageCalc = useMemo(() => {
    const t = Math.max(0, tradeAmount);
    if (segment === 'delivery') {
      return {
        choice: +(t * 0.002).toFixed(2),
        zerodha: 0,
        groww: +Math.min(20, Math.max(t > 0 ? 5 : 0, t * 0.001)).toFixed(2),
        angelone: +Math.min(20, Math.max(t > 0 ? 5 : 0, t * 0.001)).toFixed(2),
        upstox: +Math.min(20, t * 0.025).toFixed(2),
        note: 'Choice standard 0.20% delivery rate (discount plans exist). Zerodha ₹0; Groww/Angel One 0.1% (min ₹5, cap ₹20); Upstox 2.5% (cap ₹20).',
      };
    }
    if (segment === 'intraday') {
      return {
        choice: +(t * 0.0002).toFixed(2),
        zerodha: +Math.min(20, t * 0.0003).toFixed(2),
        groww: +Math.min(20, t * 0.001).toFixed(2),
        angelone: +Math.min(20, Math.max(t > 0 ? 5 : 0, t * 0.001)).toFixed(2),
        upstox: +Math.min(20, t * 0.001).toFixed(2),
        note: 'Choice published standard 0.02% rate (flat ₹20 discount plans also exist) vs peer % caps (all peers capped at ₹20/order).',
      };
    }
    return {
      choice: 20,
      zerodha: 20,
      groww: 20,
      angelone: 20,
      upstox: 20,
      note: 'Discount-plan comparison at ₹20/order. Note: Choice’s published standard schedule on choiceindia.com lists ₹25 per lot for Options and 0.02% for Futures.',
    };
  }, [tradeAmount, segment]);

  const mtfCalc = useMemo(() => {
    const p = Math.max(0, mtfAmount);
    const d = Math.max(1, mtfDays);
    const calc = (ratePct: number) => +((p * (ratePct / 100) * d) / 365).toFixed(2);
    return {
      choice: calc(18.0),
      zerodha: calc(14.6),
      groww: calc(14.95),
      angelone: calc(14.99),
      upstox: calc(18.25),
    };
  }, [mtfAmount, mtfDays]);

  return (
    <section id="sec-pricing" className="scroll-mt-20 lg:scroll-mt-8 space-y-6">
      <SectionHeader
        number="05"
        title="Pricing and Brokerage Comparison"
        subtitle="Compare account opening fees, annual charges, brokerage, share-selling (DP) fees, MTF loan rates, and calculate exact trade costs."
      />

      {/* Priority 6: Brokerage and MTF Simulators Separated into Tabs */}
      <div className="rounded-lg border border-slate-200 bg-white overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3">
          <div className="flex gap-1.5">
            <button
              onClick={() => setSimTab('brokerage')}
              className={`rounded px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                simTab === 'brokerage' ? 'bg-slate-900 text-white' : 'bg-white text-slate-700 border border-slate-200'
              }`}
            >
              Brokerage Cost Simulator
            </button>
            <button
              onClick={() => setSimTab('mtf')}
              className={`rounded px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                simTab === 'mtf' ? 'bg-slate-900 text-white' : 'bg-white text-slate-700 border border-slate-200'
              }`}
            >
              MTF Interest Simulator
            </button>
          </div>
          {simTab === 'brokerage' && (
            <div className="flex gap-1.5">
              <button
                onClick={() => { setTradeAmount(10000); setSegment('delivery'); }}
                className="rounded border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                ₹10K Delivery
              </button>
              <button
                onClick={() => { setTradeAmount(100000); setSegment('delivery'); }}
                className="rounded border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                ₹1L Delivery
              </button>
              <button
                onClick={() => { setTradeAmount(500000); setSegment('intraday'); }}
                className="rounded border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                ₹5L Intraday
              </button>
            </div>
          )}
        </div>

        <div className="p-5">
          {simTab === 'brokerage' ? (
            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600">Trade Value (₹)</label>
                  <input
                    type="number"
                    min={1000}
                    step={5000}
                    value={tradeAmount}
                    onChange={(e) => setTradeAmount(Number(e.target.value) || 0)}
                    className="mt-1 w-full rounded border border-slate-300 px-3 py-1.5 font-mono-num text-xs focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600">Segment</label>
                  <select
                    value={segment}
                    onChange={(e) => setSegment(e.target.value as 'delivery' | 'intraday' | 'fo')}
                    className="mt-1 w-full rounded border border-slate-300 px-3 py-1.5 text-xs focus:border-blue-600 focus:outline-none"
                  >
                    <option value="delivery">Equity Delivery</option>
                    <option value="intraday">Equity Intraday</option>
                    <option value="fo">F&amp;O (1 Order)</option>
                  </select>
                </div>
              </div>
              <div className="grid gap-2 sm:grid-cols-5">
                {(['choice', 'zerodha', 'groww', 'angelone', 'upstox'] as BrokerId[]).map((id) => {
                  const cost = brokerageCalc[id];
                  const diff = +(brokerageCalc.choice - cost).toFixed(2);
                  return (
                    <div
                      key={id}
                      className={`rounded border p-3 text-xs ${
                        id === 'choice' ? 'border-blue-300 bg-blue-50/60' : 'border-slate-200 bg-slate-50/50'
                      }`}
                    >
                      <div className="font-semibold text-slate-700">{BROKERS[id].shortName}</div>
                      <div className="mt-1 font-mono-num text-base font-bold text-slate-900">₹{cost.toFixed(2)}</div>
                      {id !== 'choice' && (
                        <div className={`mt-0.5 text-[11px] font-mono-num ${diff > 0 ? 'text-rose-600' : diff < 0 ? 'text-emerald-600' : 'text-slate-500'}`}>
                          {diff > 0 ? `Choice +₹${diff}` : diff < 0 ? `Choice −₹${Math.abs(diff)}` : 'Parity'}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
              <p className="text-[11px] text-slate-500">{brokerageCalc.note}</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600">Funded MTF Amount (₹)</label>
                  <input
                    type="number"
                    min={10000}
                    step={25000}
                    value={mtfAmount}
                    onChange={(e) => setMtfAmount(Number(e.target.value) || 0)}
                    className="mt-1 w-full rounded border border-slate-300 px-3 py-1.5 font-mono-num text-xs focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600">Holding Days</label>
                  <input
                    type="number"
                    min={1}
                    max={365}
                    value={mtfDays}
                    onChange={(e) => setMtfDays(Number(e.target.value) || 1)}
                    className="mt-1 w-full rounded border border-slate-300 px-3 py-1.5 font-mono-num text-xs focus:border-blue-600 focus:outline-none"
                  />
                </div>
              </div>
              <div className="grid gap-2 sm:grid-cols-5">
                {[
                  { id: 'choice' as BrokerId, rate: '18.00% p.a.' },
                  { id: 'zerodha' as BrokerId, rate: '14.60% p.a.' },
                  { id: 'groww' as BrokerId, rate: '14.95% p.a.' },
                  { id: 'angelone' as BrokerId, rate: '14.99% p.a.' },
                  { id: 'upstox' as BrokerId, rate: '18.25% p.a.' },
                ].map((item) => {
                  const cost = mtfCalc[item.id];
                  const diff = +(mtfCalc.choice - cost).toFixed(2);
                  return (
                    <div
                      key={item.id}
                      className={`rounded border p-3 text-xs ${
                        item.id === 'choice' ? 'border-blue-300 bg-blue-50/60' : 'border-slate-200 bg-slate-50/50'
                      }`}
                    >
                      <div className="font-semibold text-slate-700">
                        {BROKERS[item.id].shortName} <span className="text-[10px] text-slate-500">({item.rate})</span>
                      </div>
                      <div className="mt-1 font-mono-num text-base font-bold text-slate-900">
                        ₹{cost.toLocaleString('en-IN')}
                      </div>
                      {item.id !== 'choice' && (
                        <div className={`mt-0.5 text-[11px] font-mono-num ${diff > 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
                          {diff > 0 ? `Choice +₹${diff.toLocaleString('en-IN')}` : `Choice −₹${Math.abs(diff).toLocaleString('en-IN')}`}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
              <p className="text-[11px] text-slate-500">
                Excludes ~₹10–20 + GST pledge/unpledge request charges per scrip across brokers.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Full Tariff Matrix */}
      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-3">
          <h3 className="text-sm font-bold text-slate-900">Tariff &amp; Charges Benchmark Matrix</h3>
          <div className="flex items-center gap-1 rounded border border-slate-200 bg-white p-1">
            <span className="px-2 text-[11px] font-medium text-slate-500">Delta vs:</span>
            {PEERS.map((peer) => (
              <button
                key={peer}
                onClick={() => setSelectedPeer(peer)}
                className={`rounded px-2 py-0.5 text-xs font-semibold cursor-pointer ${
                  selectedPeer === peer ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {BROKERS[peer].shortName}
              </button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-500 uppercase">
                <th className="px-4 py-3 min-w-[200px]">Parameter</th>
                <th className="bg-blue-50/70 px-4 py-3 text-blue-900 min-w-[140px]">Choice</th>
                <th className="px-4 py-3 min-w-[120px]">Zerodha</th>
                <th className="px-4 py-3 min-w-[120px]">Groww</th>
                <th className="px-4 py-3 min-w-[120px]">Angel One</th>
                <th className="px-4 py-3 min-w-[120px]">Upstox</th>
                <th className="border-l border-slate-200 bg-slate-100/70 px-4 py-3 min-w-[130px]">
                  Delta vs {BROKERS[selectedPeer].shortName}
                </th>
                <th className="bg-slate-100/70 px-4 py-3 min-w-[120px]">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {PRICING_PARAMETERS.map((row) => {
                const comp =
                  row.numericChoiceComparisonPossible && row.numericValues
                    ? compareChoiceVsCompetitor(
                        row.numericValues.choice,
                        row.numericValues[selectedPeer],
                        selectedPeer,
                        row.direction,
                        row.unit || ''
                      )
                    : null;
                return (
                  <tr key={row.id} className="align-top hover:bg-slate-50/60">
                    <td className="px-4 py-3.5">
                      <div className="font-semibold text-slate-900">{row.parameter}</div>
                      <div className="mt-1 text-[11px] text-slate-500">{row.gapNote}</div>
                      <div className="mt-0.5 text-[10px] text-slate-400">
                        {row.sourceRecord.classification} · {row.sourceRecord.publisher}
                      </div>
                    </td>
                    <td className="bg-blue-50/30 px-4 py-3.5 font-semibold text-blue-900">{row.displayValues.choice}</td>
                    <td className="px-4 py-3.5 text-slate-700">{row.displayValues.zerodha}</td>
                    <td className="px-4 py-3.5 text-slate-700">{row.displayValues.groww}</td>
                    <td className="px-4 py-3.5 text-slate-700">{row.displayValues.angelone}</td>
                    <td className="px-4 py-3.5 text-slate-700">{row.displayValues.upstox}</td>
                    <td className="border-l border-slate-200 px-4 py-3.5 font-mono-num">
                      {comp ? (
                        <div>
                          <div className="font-semibold text-slate-900">{comp.absDiffDisplay}</div>
                          <div className="text-[11px] text-slate-500">{comp.pctDiffDisplay}</div>
                        </div>
                      ) : (
                        <span className="text-slate-500">Plan-dependent</span>
                      )}
                    </td>
                    <td className="px-4 py-3.5">
                      <ChoiceStatusBadge status={row.choiceStatus} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <SectionInsights
        findings={[
          'Choice’s DP sell fee (~₹10–15 + GST) is lower than Groww, Angel One, and Upstox (₹20 + GST) and matches or edges Zerodha (₹13 + GST); its ₹200/yr AMC beats Zerodha/Upstox (₹300) and Angel One (₹240), while all 5 offer ₹0 online individual account opening.',
          'Standard equity delivery at 0.20% costs ₹200 on a ₹1L trade vs ₹0 at Zerodha and ₹20 cap at Groww, Angel One, and Upstox.',
          'MTF interest (~18.00% p.a.) is +340 bps costlier than Zerodha (~14.60%) and +301–305 bps higher than Angel One/Groww.',
        ]}
        competitiveGap="Up to 10x costlier standard equity delivery on ₹1L+ tickets and +301–340 bps higher MTF borrowing rates vs Zerodha, Groww, and Angel One."
        recommendation="Adopt a default ₹0 or ₹20-capped digital delivery plan on Choice FinX, launch tiered ~14.9% MTF rates, and enforce pre-order fee previews."
      />
    </section>
  );
};
