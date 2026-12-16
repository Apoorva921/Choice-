import React, { useMemo, useState } from 'react';
import {
  CHOICE_VERIFIED_CITIES,
  COMPETITOR_PHYSICAL_LOCATIONS,
  EXPANSION_OPPORTUNITIES,
} from '../data/verifiedData';
import { ChoiceVerifiedCity, CompetitorPhysicalLocation, ExpansionOpportunity } from '../data/types';

// Linear bounding-box projection tuned for India mainland (lon 68.0..97.5, lat 7.5..36.5)
function projectIndia(lat: number, lon: number): { x: number; y: number } {
  const minLon = 67.5;
  const maxLon = 97.5;
  const minLat = 7.0;
  const maxLat = 36.5;
  const width = 420;
  const height = 460;
  const x = ((lon - minLon) / (maxLon - minLon)) * width;
  const y = height - ((lat - minLat) / (maxLat - minLat)) * height;
  return { x: +x.toFixed(1), y: +y.toFixed(1) };
}

// Simplified clean India mainland silhouette polygon in lat/lon projected to SVG
const INDIA_OUTLINE_COORDS: [number, number][] = [
  [35.5, 74.0], [36.2, 76.5], [34.5, 78.8], [32.2, 78.8], [31.0, 79.8], [29.8, 80.5],
  [28.5, 81.2], [27.5, 84.5], [27.2, 88.2], [27.8, 91.5], [28.4, 95.8], [27.0, 97.0],
  [25.5, 95.2], [23.8, 93.2], [22.0, 92.8], [24.2, 91.8], [25.2, 90.0], [22.0, 89.0],
  [21.5, 87.0], [19.8, 85.8], [17.7, 83.3], [15.5, 80.2], [13.1, 80.3], [10.8, 79.8],
  [8.1, 77.5], [8.5, 76.9], [10.0, 76.2], [12.9, 74.8], [15.4, 73.8], [19.0, 72.8],
  [21.2, 72.6], [20.7, 70.9], [22.5, 69.0], [23.7, 68.5], [24.5, 71.0], [26.8, 70.0],
  [29.5, 73.8], [32.2, 74.6], [34.0, 73.9],
];

const INDIA_SVG_PATH =
  INDIA_OUTLINE_COORDS.map(([lat, lon], idx) => {
    const p = projectIndia(lat, lon);
    return `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`;
  }).join(' ') + ' Z';

type SelectedPin =
  | { kind: 'choice'; data: ChoiceVerifiedCity }
  | { kind: 'competitor'; data: CompetitorPhysicalLocation }
  | { kind: 'hypothesis'; data: ExpansionOpportunity };

export const IndiaBranchMap: React.FC = () => {
  const [regionFilter, setRegionFilter] = useState<'All' | 'West' | 'North' | 'South' | 'East' | 'Central'>('All');
  const [stateFilter, setStateFilter] = useState<string>('All');
  const [showChoice, setShowChoice] = useState(true);
  const [showCompetitors, setShowCompetitors] = useState(true);
  const [showHypotheses, setShowHypotheses] = useState(true);
  const [selectedPin, setSelectedPin] = useState<SelectedPin>({
    kind: 'choice',
    data: CHOICE_VERIFIED_CITIES[0],
  });

  const states = useMemo(() => {
    const set = new Set(CHOICE_VERIFIED_CITIES.map((c) => c.state));
    return ['All', ...Array.from(set).sort()];
  }, []);

  const filteredChoiceCities = useMemo(() => {
    return CHOICE_VERIFIED_CITIES.filter((c) => {
      const matchReg = regionFilter === 'All' || c.region === regionFilter;
      const matchState = stateFilter === 'All' || c.state === stateFilter;
      return matchReg && matchState;
    });
  }, [regionFilter, stateFilter]);

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
        <div>
          <h3 className="text-sm font-bold text-slate-900">
            Interactive India Physical Presence Map
          </h3>
          <p className="text-xs text-slate-500">
            Click any pin to inspect verified Choice branch addresses, competitor HQs, or expansion hypotheses.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={regionFilter}
            onChange={(e) => setRegionFilter(e.target.value as typeof regionFilter)}
            className="rounded border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700"
          >
            <option value="All">All Regions</option>
            <option value="West">West</option>
            <option value="North">North</option>
            <option value="South">South</option>
            <option value="East">East</option>
            <option value="Central">Central</option>
          </select>

          <select
            value={stateFilter}
            onChange={(e) => setStateFilter(e.target.value)}
            className="rounded border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700"
          >
            {states.map((st) => (
              <option key={st} value={st}>
                {st === 'All' ? 'All States' : st}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Layer Toggles */}
      <div className="mt-3 flex flex-wrap gap-3 text-xs">
        <label className="inline-flex items-center gap-1.5 cursor-pointer">
          <input type="checkbox" checked={showChoice} onChange={(e) => setShowChoice(e.target.checked)} />
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-blue-700" />
          <span className="font-medium text-slate-700">Choice Verified Hubs ({filteredChoiceCities.length})</span>
        </label>
        <label className="inline-flex items-center gap-1.5 cursor-pointer">
          <input type="checkbox" checked={showCompetitors} onChange={(e) => setShowCompetitors(e.target.checked)} />
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-slate-600" />
          <span className="font-medium text-slate-700">Competitor Verified HQs ({COMPETITOR_PHYSICAL_LOCATIONS.length})</span>
        </label>
        <label className="inline-flex items-center gap-1.5 cursor-pointer">
          <input type="checkbox" checked={showHypotheses} onChange={(e) => setShowHypotheses(e.target.checked)} />
          <span className="inline-block h-2.5 w-2.5 rounded-full border-2 border-amber-600 bg-amber-100" />
          <span className="font-medium text-slate-700">Expansion Hypotheses / Gaps</span>
        </label>
      </div>

      <div className="mt-4 grid gap-5 lg:grid-cols-12 items-start">
        {/* SVG Map */}
        <div className="lg:col-span-7 rounded-lg border border-slate-100 bg-slate-50/70 p-3 flex justify-center">
          <svg viewBox="0 0 420 460" className="w-full max-w-[400px] h-auto" role="img" aria-label="India Branch Map">
            <path d={INDIA_SVG_PATH} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />

            {/* Competitor HQs */}
            {showCompetitors &&
              COMPETITOR_PHYSICAL_LOCATIONS.map((loc, idx) => {
                const { x, y } = projectIndia(loc.lat, loc.lon);
                const offset = idx * 3;
                const active = selectedPin.kind === 'competitor' && selectedPin.data.id === loc.id;
                return (
                  <g
                    key={loc.id}
                    onClick={() => setSelectedPin({ kind: 'competitor', data: loc })}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={x + offset - 4}
                      cy={y + 4}
                      r={active ? 6.5 : 4.5}
                      fill="#475569"
                      stroke="#FFFFFF"
                      strokeWidth="1.5"
                    />
                  </g>
                );
              })}

            {/* Expansion Hypotheses */}
            {showHypotheses &&
              EXPANSION_OPPORTUNITIES.map((op) => {
                const { x, y } = projectIndia(op.lat, op.lon);
                const active = selectedPin.kind === 'hypothesis' && selectedPin.data.market === op.market;
                return (
                  <g
                    key={op.market}
                    onClick={() => setSelectedPin({ kind: 'hypothesis', data: op })}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={x}
                      cy={y}
                      r={active ? 7 : 5}
                      fill="#FEF3C7"
                      stroke="#D97706"
                      strokeWidth="2"
                      strokeDasharray="2 1"
                    />
                  </g>
                );
              })}

            {/* Choice Verified Branch Hubs */}
            {showChoice &&
              filteredChoiceCities.map((city) => {
                const { x, y } = projectIndia(city.lat, city.lon);
                const active = selectedPin.kind === 'choice' && selectedPin.data.city === city.city;
                return (
                  <g
                    key={city.city}
                    onClick={() => setSelectedPin({ kind: 'choice', data: city })}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={x}
                      cy={y}
                      r={active ? 7.5 : 5.5}
                      fill="#1D4ED8"
                      stroke="#FFFFFF"
                      strokeWidth="1.5"
                    />
                    <text
                      x={x + 8}
                      y={y + 3}
                      fontSize="9"
                      fontWeight={active ? '700' : '500'}
                      fill="#1E293B"
                    >
                      {city.city.replace(' (HQ & Branches)', '')}
                    </text>
                  </g>
                );
              })}
          </svg>
        </div>

        {/* Selected Location Inspector */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 text-xs space-y-2">
            {selectedPin.kind === 'choice' && (
              <>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded bg-blue-700 px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                    Choice Verified Hub
                  </span>
                  <span className="text-[11px] text-slate-500">
                    {selectedPin.data.region} · {selectedPin.data.tier}
                  </span>
                </div>
                <div className="text-sm font-bold text-slate-900">
                  {selectedPin.data.city}, {selectedPin.data.state}
                </div>
                <p className="text-slate-700">
                  <strong>Presence Type:</strong> {selectedPin.data.presenceType}
                </p>
                <p className="text-slate-700">
                  <strong>Verified Localities:</strong> {selectedPin.data.verifiedLocalities}
                </p>
                <p className="text-[11px] text-slate-500">
                  Source: {selectedPin.data.sourceRecord.publisher} ({selectedPin.data.sourceRecord.classification})
                </p>
              </>
            )}

            {selectedPin.kind === 'competitor' && (
              <>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded bg-slate-700 px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                    Competitor Physical Location
                  </span>
                  <span className="text-[11px] text-slate-500">{selectedPin.data.state}</span>
                </div>
                <div className="text-sm font-bold text-slate-900">
                  {selectedPin.data.brokerId.toUpperCase()} — {selectedPin.data.city}
                </div>
                <p className="text-slate-700">
                  <strong>Type:</strong> {selectedPin.data.locationType}
                </p>
                <p className="text-slate-700">{selectedPin.data.networkNote}</p>
                <p className="text-[11px] text-slate-500">
                  Source: {selectedPin.data.sourceRecord.publisher} ({selectedPin.data.sourceRecord.classification})
                </p>
              </>
            )}

            {selectedPin.kind === 'hypothesis' && (
              <>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded border border-amber-300 bg-amber-50 px-2 py-0.5 text-[10px] font-bold uppercase text-amber-800">
                    {selectedPin.data.evidenceTag}
                  </span>
                  <span className="text-[11px] text-slate-500">{selectedPin.data.region}</span>
                </div>
                <div className="text-sm font-bold text-slate-900">
                  {selectedPin.data.market} ({selectedPin.data.state})
                </div>
                <p className="text-slate-700">
                  <strong>Choice Current:</strong> {selectedPin.data.currentChoicePresence}
                </p>
                <p className="text-slate-700">
                  <strong>Competitor Presence:</strong> {selectedPin.data.competitorBenchmark}
                </p>
                <p className="text-slate-600">{selectedPin.data.rationale}</p>
              </>
            )}
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-4 text-xs text-slate-600 space-y-1.5">
            <div className="font-bold text-slate-900">Map Data Accuracy Note</div>
            <p>• Only verified Choice offices (17 major cities across 20–24 states) and verified competitor head/corporate cities are shown on this map.</p>
            <p>• Angel One’s 10,000+ Authorised Persons across 1,000+ cities are noted at network level (exact city-by-city lists are not public).</p>
            <p>• City-by-city active customer counts are <strong>Insufficient Data</strong> and are never estimated or made up.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
