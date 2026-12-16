import React, { useState } from 'react';
import { Check, Minus, X } from 'lucide-react';
import { PRODUCT_FEATURES } from '../data/verifiedData';
import { BrokerId } from '../data/types';
import { ChoiceStatusBadge } from '../components/ChoiceStatusBadge';
import { SectionHeader } from '../components/SectionHeader';
import { SectionInsights } from '../components/SectionInsights';

export const ProductsSection: React.FC = () => {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <section id="sec-products" className="scroll-mt-20 lg:scroll-mt-8 space-y-6">
      <SectionHeader
        number="04"
        title="Products and Services Comparison"
        subtitle="Compare products offered across trading APIs, mutual funds, insurance, loans, research, bonds, and US stocks."
      />

      <div className="flex justify-end">
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="rounded border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
        >
          {showDetails ? 'Hide Product Notes' : 'Show Full Product Details'}
        </button>
      </div>

      {/* Product Portfolio Matrix */}
      <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-slate-500 uppercase">
              <th className="px-4 py-3 min-w-[200px]">Product / Feature</th>
              <th className="bg-blue-50/70 px-4 py-3 text-blue-900 min-w-[155px]">Choice</th>
              <th className="px-4 py-3 min-w-[130px]">Zerodha</th>
              <th className="px-4 py-3 min-w-[130px]">Groww</th>
              <th className="px-4 py-3 min-w-[130px]">Angel One</th>
              <th className="px-4 py-3 min-w-[130px]">Upstox</th>
              <th className="px-4 py-3 min-w-[125px]">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {PRODUCT_FEATURES.map((feat) => (
              <tr key={feat.id} className="align-top hover:bg-slate-50/60">
                <td className="px-4 py-3.5">
                  <div className="font-semibold text-slate-900">{feat.feature}</div>
                  {showDetails && (
                    <div className="mt-1 text-[11px] text-slate-500">
                      {feat.strategicImplication} · <em>{feat.sourceRecord.classification}</em>
                    </div>
                  )}
                </td>
                {(['choice', 'zerodha', 'groww', 'angelone', 'upstox'] as BrokerId[]).map((id) => {
                  const avail = feat.availability[id];
                  return (
                    <td key={id} className={`px-4 py-3.5 ${id === 'choice' ? 'bg-blue-50/30' : ''}`}>
                      <div className="inline-flex items-center gap-1 font-semibold">
                        {avail === 'Available' && <Check className="h-3.5 w-3.5 text-emerald-600" />}
                        {avail === 'Limited / Paid' && <Minus className="h-3.5 w-3.5 text-slate-500" />}
                        {(avail === 'Not Available' || avail === 'Discontinued') && (
                          <X className="h-3.5 w-3.5 text-rose-500" />
                        )}
                        <span className="text-slate-800">{avail}</span>
                      </div>
                      {showDetails && (
                        <p className="mt-1 text-[11px] leading-relaxed text-slate-600">{feat.details[id]}</p>
                      )}
                    </td>
                  );
                })}
                <td className="px-4 py-3.5">
                  <ChoiceStatusBadge status={feat.choicePosition} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <SectionInsights
        findings={[
          'Choice OpenAPI offers free REST & WebSocket trading APIs (connected with AlgoTest and Quantsapp), while Groww (~₹499/mo) and Zerodha Connect live data (₹500/mo) charge monthly fees.',
          'Choice manages ₹5,577 Cr in wealth assets (Direct + Regular Mutual Funds), ₹93 Cr in insurance premiums, and lending (~12% of group revenue).',
          'All five brokers are equal on direct US stocks after Groww stopped US stock investing in June 2024.',
        ]}
        competitiveGap="Choice’s digital Direct Mutual Fund experience and automated advisory tools are less polished than Groww and Angel One."
        recommendation="Make free trading APIs, zero-commission mutual funds, and insurance easy to find and use inside the Choice FinX app."
      />
    </section>
  );
};
