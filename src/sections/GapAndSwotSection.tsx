import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { CHOICE_SWOT, GAP_ANALYSIS_ITEMS } from '../data/verifiedData';
import { CompetitiveStatus, SwotItem } from '../data/types';
import { ChoiceStatusBadge } from '../components/ChoiceStatusBadge';
import { SectionHeader } from '../components/SectionHeader';

const ALL_STATUSES: CompetitiveStatus[] = [
  'Competitive Leader',
  'Competitive',
  'At Par',
  'Needs Improvement',
  'Significant Gap',
  'Insufficient Data',
];

export const GapAndSwotSection: React.FC = () => {
  const [statusFilter, setStatusFilter] = useState<'All' | CompetitiveStatus>('All');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [expandedGapId, setExpandedGapId] = useState<string | null>(null);
  const [evidenceFilter, setEvidenceFilter] = useState<'All' | 'Verified Evidence' | 'Hypothesis — Requires Validation'>('All');

  const statusCounts = useMemo(() => {
    const map: Record<CompetitiveStatus, number> = {
      'Competitive Leader': 0,
      Competitive: 0,
      'At Par': 0,
      'Needs Improvement': 0,
      'Significant Gap': 0,
      'Insufficient Data': 0,
    };
    for (const item of GAP_ANALYSIS_ITEMS) {
      map[item.classification] += 1;
    }
    return map;
  }, []);

  const filteredGaps = useMemo(() => {
    return GAP_ANALYSIS_ITEMS.filter((item) => {
      const matchStatus = statusFilter === 'All' || item.classification === statusFilter;
      const matchCat = categoryFilter === 'All' || item.category === categoryFilter;
      return matchStatus && matchCat;
    });
  }, [statusFilter, categoryFilter]);

  const filterSwot = (items: SwotItem[]) =>
    evidenceFilter === 'All' ? items : items.filter((i) => i.evidenceType === evidenceFilter);

  return (
    <section id="sec-gaps" className="scroll-mt-20 lg:scroll-mt-8 space-y-10">
      {/* 08A. WHERE CHOICE IS LOSING & WINNING (Compact Cards with Expandable Evidence & Recommendations) */}
      <div className="space-y-5">
        <SectionHeader
          number="08"
          title="Where Choice Is Winning & Losing"
          subtitle="Simple side-by-side comparison against the strongest competitor in each area. Open any card for supporting facts and next steps."
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => setStatusFilter('All')}
              className={`rounded border px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                statusFilter === 'All'
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : 'border-slate-200 bg-white text-slate-700'
              }`}
            >
              All ({GAP_ANALYSIS_ITEMS.length})
            </button>
            {ALL_STATUSES.map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`rounded border px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                  statusFilter === st
                    ? 'border-blue-600 bg-blue-50 text-blue-900'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {st} ({statusCounts[st]})
              </button>
            ))}
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="rounded border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700"
          >
            <option value="All">All Categories</option>
            <option value="Business Performance">Business Performance</option>
            <option value="Products & Pricing">Products &amp; Pricing</option>
            <option value="Geography">Geography</option>
            <option value="Customer Experience">Customer Experience</option>
          </select>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {filteredGaps.map((item) => {
            const isOpen = expandedGapId === item.id;
            return (
              <div key={item.id} className="rounded-lg border border-slate-200 bg-white p-4 text-xs space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-semibold uppercase text-slate-400">{item.category}</span>
                    <h3 className="text-sm font-bold text-slate-900">{item.parameter}</h3>
                  </div>
                  <ChoiceStatusBadge status={item.classification} />
                </div>

                <div className="grid gap-2 sm:grid-cols-2">
                  <div className="rounded border border-blue-100 bg-blue-50/40 p-2.5">
                    <div className="text-[10px] font-bold uppercase text-blue-800">Choice Position</div>
                    <div className="mt-0.5 font-medium text-slate-900">{item.choicePosition}</div>
                  </div>
                  <div className="rounded border border-slate-200 bg-slate-50 p-2.5">
                    <div className="text-[10px] font-bold uppercase text-slate-500">
                      Leader: {item.leadingCompetitor}
                    </div>
                    <div className="mt-0.5 font-medium text-slate-800">{item.leadingCompetitorMetric}</div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-2">
                  <span className="text-slate-600 truncate">
                    <strong>Gap:</strong> {item.competitiveGap}
                  </span>
                  <button
                    onClick={() => setExpandedGapId(isOpen ? null : item.id)}
                    className="inline-flex shrink-0 items-center gap-1 font-semibold text-blue-700 hover:underline cursor-pointer"
                  >
                    {isOpen ? (
                      <>
                        Hide <ChevronUp className="h-3.5 w-3.5" />
                      </>
                    ) : (
                      <>
                        Evidence &amp; Action <ChevronDown className="h-3.5 w-3.5" />
                      </>
                    )}
                  </button>
                </div>

                {isOpen && (
                  <div className="space-y-2 rounded border border-slate-200 bg-slate-50/70 p-3 text-slate-700">
                    <p><strong>Evidence:</strong> {item.evidence}</p>
                    <p><strong>Full Gap:</strong> {item.competitiveGap}</p>
                    <p className="text-emerald-900"><strong>Recommendation:</strong> {item.recommendedImprovement}</p>
                    <p className="font-semibold text-blue-900"><strong>Target KPI:</strong> {item.targetKpi}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 08B. CHOICE-CENTRIC SWOT */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Choice SWOT Summary</h3>
            <p className="text-xs text-slate-500">
              Choice’s strengths, weaknesses, opportunities, and threats—each tagged as verified facts or ideas needing validation.
            </p>
          </div>
          <div className="flex gap-1 rounded border border-slate-200 bg-white p-1">
            {(['All', 'Verified Evidence', 'Hypothesis — Requires Validation'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setEvidenceFilter(f)}
                className={`rounded px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                  evidenceFilter === f ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {f === 'Hypothesis — Requires Validation' ? 'Hypotheses' : f}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {[
            { key: 'strengths' as const, label: 'Strengths (Choice Advantages)', tone: 'border-emerald-200 bg-emerald-50/20', head: 'text-emerald-900' },
            { key: 'weaknesses' as const, label: 'Weaknesses (Choice Gaps)', tone: 'border-rose-200 bg-rose-50/20', head: 'text-rose-900' },
            { key: 'opportunities' as const, label: 'Opportunities (Strategic Levers)', tone: 'border-blue-200 bg-blue-50/20', head: 'text-blue-900' },
            { key: 'threats' as const, label: 'Threats (External Risks)', tone: 'border-slate-300 bg-slate-50', head: 'text-slate-900' },
          ].map((q) => (
            <div key={q.key} className={`rounded-lg border ${q.tone} p-4`}>
              <h4 className={`text-xs font-bold uppercase tracking-wider ${q.head}`}>{q.label}</h4>
              <ul className="mt-3 space-y-2.5 text-xs">
                {filterSwot(CHOICE_SWOT[q.key]).map((item) => (
                  <li key={item.id} className="rounded border border-slate-200 bg-white p-3">
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <span className="font-bold text-slate-900">{item.title}</span>
                      <span
                        className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                          item.evidenceType === 'Verified Evidence'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-slate-100 text-slate-700 border border-slate-200'
                        }`}
                      >
                        {item.evidenceType}
                      </span>
                    </div>
                    <p className="mt-1 text-slate-700 leading-relaxed">{item.detail}</p>
                    <div className="mt-1.5 text-[10px] text-slate-400">
                      Source: {item.source} · Peer Context: {item.relatedCompetitor}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
