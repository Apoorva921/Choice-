import React, { useMemo, useState } from 'react';
import {
  BROKERS,
  CHOICE_VERIFIED_CITIES,
  EXPANSION_OPPORTUNITIES,
  GEO_COMPARISON,
} from '../data/verifiedData';
import { SectionHeader } from '../components/SectionHeader';
import { SectionInsights } from '../components/SectionInsights';
import { CollapsibleDetail } from '../components/CollapsibleDetail';
import { IndiaBranchMap } from '../components/IndiaBranchMap';

export const GeographySection: React.FC = () => {
  const [regionFilter, setRegionFilter] = useState<'All' | 'West' | 'North' | 'South' | 'East' | 'Central'>('All');

  const filteredCities = useMemo(() => {
    if (regionFilter === 'All') return CHOICE_VERIFIED_CITIES;
    return CHOICE_VERIFIED_CITIES.filter((c) => c.region === regionFilter);
  }, [regionFilter]);

  const regionalConcentration = useMemo(() => {
    const counts: Record<string, { cities: number; states: Set<string> }> = {
      West: { cities: 0, states: new Set() },
      North: { cities: 0, states: new Set() },
      South: { cities: 0, states: new Set() },
      East: { cities: 0, states: new Set() },
      Central: { cities: 0, states: new Set() },
    };
    for (const c of CHOICE_VERIFIED_CITIES) {
      counts[c.region].cities += 1;
      counts[c.region].states.add(c.state);
    }
    return Object.entries(counts).map(([region, info]) => ({
      region,
      cityCount: info.cities,
      states: Array.from(info.states).join(', '),
    }));
  }, []);

  return (
    <section id="sec-geography" className="scroll-mt-20 lg:scroll-mt-8 space-y-6">
      <SectionHeader
        number="06"
        title="Geographical Presence Comparison"
        subtitle="Interactive India branch map, physical offices vs online reach, regional strength, and potential expansion markets."
      />

      {/* Priority 6: Map First */}
      <IndiaBranchMap />

      {/* Priority 6: Regional & Competitor Comparison Second */}
      <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-slate-500 uppercase">
              <th className="px-4 py-3">Broker</th>
              <th className="px-4 py-3">Distribution Model</th>
              <th className="px-4 py-3">Direct Physical Branches</th>
              <th className="px-4 py-3">Partner / AP / CBA Network</th>
              <th className="px-4 py-3">States &amp; City Reach</th>
              <th className="px-4 py-3">Digital Availability</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {GEO_COMPARISON.map((row) => {
              const broker = BROKERS[row.brokerId];
              return (
                <tr key={row.brokerId} className={broker.isBenchmark ? 'bg-blue-50/40' : 'hover:bg-slate-50/60'}>
                  <td className="px-4 py-3.5 font-semibold text-slate-900">{broker.shortName}</td>
                  <td className="px-4 py-3.5 text-slate-700">{row.modelType}</td>
                  <td className="px-4 py-3.5 font-medium text-slate-800">{row.directBranches}</td>
                  <td className="px-4 py-3.5 text-slate-700">{row.partnerNetwork}</td>
                  <td className="px-4 py-3.5 text-slate-700">
                    <div className="font-medium text-slate-900">{row.statesCovered}</div>
                    <div className="text-[11px] text-slate-500">{row.cityReach}</div>
                  </td>
                  <td className="px-4 py-3.5 text-emerald-700 font-medium">{row.digitalAvailability}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Regional Concentration */}
      <div className="grid gap-4 sm:grid-cols-5">
        {regionalConcentration.map((r) => (
          <div key={r.region} className="rounded-lg border border-slate-200 bg-white p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-slate-500">{r.region}</span>
              <span className="font-mono-num text-xs font-bold text-blue-700">{r.cityCount} Hubs</span>
            </div>
            <p className="mt-1.5 text-[11px] text-slate-600">{r.states}</p>
          </div>
        ))}
      </div>

      {/* Expansion Opportunities */}
      <div className="grid gap-4 md:grid-cols-2">
        {EXPANSION_OPPORTUNITIES.map((op) => (
          <div key={op.market} className="rounded-lg border border-slate-200 bg-white p-4 text-xs">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="font-bold text-slate-900">{op.market}</div>
                <div className="text-[11px] text-slate-500">{op.state} ({op.region})</div>
              </div>
              <span
                className={`rounded border px-2 py-0.5 text-[10px] font-semibold ${
                  op.evidenceTag === 'Verified Gap'
                    ? 'border-blue-200 bg-blue-50 text-blue-800'
                    : 'border-amber-200 bg-amber-50 text-amber-800'
                }`}
              >
                {op.evidenceTag}
              </span>
            </div>
            <p className="mt-2 text-slate-700"><strong>Choice Status:</strong> {op.currentChoicePresence}</p>
            <p className="mt-1 text-slate-600"><strong>Competitor Presence:</strong> {op.competitorBenchmark}</p>
            <p className="mt-1 text-slate-600"><strong>Why This Matters:</strong> {op.rationale}</p>
          </div>
        ))}
      </div>

      {/* Priority 6: Expandable City Directory */}
      <CollapsibleDetail
        title={`Expand Verified Choice City Directory (${CHOICE_VERIFIED_CITIES.length} Major Hubs)`}
        subtitle="Filter by West, North, South, East, or Central India with exact verified localities and sources"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-4 py-2.5">
          <span className="text-xs font-semibold text-slate-600">Region Filter:</span>
          <div className="flex flex-wrap gap-1">
            {(['All', 'West', 'North', 'South', 'East', 'Central'] as const).map((reg) => (
              <button
                key={reg}
                onClick={() => setRegionFilter(reg)}
                className={`rounded px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                  regionFilter === reg ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 border border-slate-200'
                }`}
              >
                {reg}
              </button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-500 uppercase">
                <th className="px-4 py-2.5">City</th>
                <th className="px-4 py-2.5">State</th>
                <th className="px-4 py-2.5">Region / Tier</th>
                <th className="px-4 py-2.5">Verified Localities</th>
                <th className="px-4 py-2.5">Presence Type</th>
                <th className="px-4 py-2.5">Source</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredCities.map((c) => (
                <tr key={c.city}>
                  <td className="px-4 py-2.5 font-semibold text-slate-900">{c.city}</td>
                  <td className="px-4 py-2.5 text-slate-700">{c.state}</td>
                  <td className="px-4 py-2.5 text-slate-600">{c.region} · {c.tier}</td>
                  <td className="px-4 py-2.5 text-slate-700">{c.verifiedLocalities}</td>
                  <td className="px-4 py-2.5 text-slate-600">{c.presenceType}</td>
                  <td className="px-4 py-2.5 text-slate-500">{c.source}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CollapsibleDetail>

      <SectionInsights
        findings={[
          'Choice operates 210–220+ offices (70+ direct broking branches) & 67,000+ CBAs across 20–24 states, giving it physical reach where zero-branch Zerodha and Groww have no branches.',
          'Angel One reaches 1,000+ cities via 10,000+ broking Authorised Persons alongside a 4.4★ mobile app.',
          'City-level customer counts are Insufficient Data; Choice already has offices in Tier-2 hubs like Coimbatore, Bhubaneswar, Guwahati, Ranchi, and Chandigarh (choiceindia.com), so internal KYC pincode data should guide activation vs new-district expansion.',
        ]}
        competitiveGap="Illustrative hypothesis — not directly comparable: Choice CBAs sell multiple products (insurance, loans, mutual funds, broking), whereas Angel One APs focus mainly on broking. Even with 210+ offices across 20–24 states, overall active-client share stays low (0.49%)."
        recommendation="Give existing Choice partners simple digital FinX onboarding tools first before spending on new physical branches."
      />
    </section>
  );
};
