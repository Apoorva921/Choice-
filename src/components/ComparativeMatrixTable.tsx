import React, { useState } from 'react';
import { AlertTriangle, Info } from 'lucide-react';
import { BrokerId, FinancialMetricRow } from '../data/types';
import { BROKERS } from '../data/verifiedData';
import { compareChoiceVsCompetitor } from '../utils/comparison';
import { ChoiceStatusBadge } from './ChoiceStatusBadge';

interface Props {
  metrics: FinancialMetricRow[];
  title?: string;
}

const PEERS: BrokerId[] = ['zerodha', 'groww', 'angelone', 'upstox'];

export const ComparativeMatrixTable: React.FC<Props> = ({ metrics, title }) => {
  const [selectedPeer, setSelectedPeer] = useState<BrokerId>('angelone');
  const [expandedRow, setExpandedRow] = useState<string | null>(null);

  return (
    <div className="rounded-lg border border-slate-200 bg-white overflow-hidden">
      <div className="flex flex-col gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-sm font-bold text-slate-900">
            {title || 'Choice-Centric Comparative Benchmark Matrix'}
          </h3>
          <p className="text-xs text-slate-500">
            Choice is the reference benchmark. Select a peer to view exact absolute &amp; % deltas.
          </p>
        </div>
        <div className="flex items-center gap-1 rounded border border-slate-200 bg-white p-1">
          <span className="px-2 text-[11px] font-medium text-slate-500">Delta vs:</span>
          {PEERS.map((peer) => (
            <button
              key={peer}
              onClick={() => setSelectedPeer(peer)}
              className={`rounded px-2 py-0.5 text-xs font-semibold transition cursor-pointer ${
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
              <th className="bg-blue-50/80 px-4 py-3 text-blue-900 min-w-[140px]">Choice (Benchmark)</th>
              <th className="px-4 py-3 min-w-[110px]">Zerodha</th>
              <th className="px-4 py-3 min-w-[110px]">Groww</th>
              <th className="px-4 py-3 min-w-[110px]">Angel One</th>
              <th className="px-4 py-3 min-w-[110px]">Upstox</th>
              <th className="border-l border-slate-200 bg-slate-100/70 px-4 py-3 min-w-[130px]">
                Abs. Diff (vs {BROKERS[selectedPeer].shortName})
              </th>
              <th className="bg-slate-100/70 px-4 py-3 min-w-[100px]">% Diff</th>
              <th className="bg-slate-100/70 px-4 py-3 min-w-[120px]">Choice Status</th>
              <th className="bg-slate-100/70 px-4 py-3 min-w-[130px]">Advantage</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {metrics.map((row) => {
              const comp = compareChoiceVsCompetitor(
                row.values.choice,
                row.values[selectedPeer],
                selectedPeer,
                row.direction,
                row.unit
              );
              const isExpanded = expandedRow === row.id;

              return (
                <React.Fragment key={row.id}>
                  <tr className="hover:bg-slate-50/70">
                    <td className="px-4 py-3">
                      <div className="font-semibold text-slate-900">{row.parameter}</div>
                      <div className="mt-0.5 flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
                        <span>{row.period}</span>
                        <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-600">
                          {row.sourceRecord.classification}
                        </span>
                        <button
                          onClick={() => setExpandedRow(isExpanded ? null : row.id)}
                          className="inline-flex items-center gap-1 text-blue-700 hover:underline cursor-pointer"
                        >
                          <Info className="h-3 w-3" />
                          {isExpanded ? 'Hide audit' : 'Source & scope'}
                        </button>
                      </div>
                    </td>
                    <td className="bg-blue-50/30 px-4 py-3 font-mono-num font-semibold text-blue-900">
                      {row.displayValues.choice}
                    </td>
                    <td className={`px-4 py-3 font-mono-num ${selectedPeer === 'zerodha' ? 'bg-slate-100/60 font-semibold' : 'text-slate-700'}`}>
                      {row.displayValues.zerodha}
                    </td>
                    <td className={`px-4 py-3 font-mono-num ${selectedPeer === 'groww' ? 'bg-slate-100/60 font-semibold' : 'text-slate-700'}`}>
                      {row.displayValues.groww}
                    </td>
                    <td className={`px-4 py-3 font-mono-num ${selectedPeer === 'angelone' ? 'bg-slate-100/60 font-semibold' : 'text-slate-700'}`}>
                      {row.displayValues.angelone}
                    </td>
                    <td className={`px-4 py-3 font-mono-num ${selectedPeer === 'upstox' ? 'bg-slate-100/60 font-semibold' : 'text-slate-700'}`}>
                      {row.displayValues.upstox}
                    </td>
                    <td className="border-l border-slate-200 px-4 py-3 font-mono-num font-semibold text-slate-800">
                      {comp.absDiffDisplay}
                    </td>
                    <td className="px-4 py-3 font-mono-num text-slate-700">{comp.pctDiffDisplay}</td>
                    <td className="px-4 py-3">
                      <ChoiceStatusBadge status={comp.status} />
                    </td>
                    <td className="px-4 py-3 text-slate-700">{comp.advantageOwner}</td>
                  </tr>
                  {isExpanded && (
                    <tr className="bg-slate-50/90">
                      <td colSpan={10} className="px-5 py-3.5 text-xs text-slate-700 space-y-2">
                        {row.accountingScopeWarning && (
                          <div className="flex items-start gap-2 rounded border border-amber-200 bg-amber-50 p-2.5 text-amber-950">
                            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700" />
                            <span>{row.accountingScopeWarning}</span>
                          </div>
                        )}
                        <div className="grid gap-3 md:grid-cols-2">
                          <div className="space-y-1">
                            <div><strong>Scope &amp; Definition:</strong> {row.scopeNote}</div>
                            <div className="text-[11px] text-slate-500">
                              <strong>Source:</strong> {row.sourceRecord.title} ({row.sourceRecord.publisher} · {row.sourceRecord.reportingPeriod} · Accessed {row.sourceRecord.accessDate}) ·{' '}
                              {row.sourceRecord.url ? (
                                <a href={row.sourceRecord.url} target="_blank" rel="noreferrer" className="text-blue-700 underline">
                                  Verified Source
                                </a>
                              ) : (
                                <span className="font-medium text-amber-800">{row.sourceRecord.verificationStatus}</span>
                              )}
                            </div>
                          </div>
                          <div>
                            <strong className="text-blue-900">What Choice Can Learn: </strong>
                            {row.learningFromPeers}
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
