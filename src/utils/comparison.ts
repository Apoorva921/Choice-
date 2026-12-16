import { BrokerId, ComparisonDirection, CompetitiveStatus } from '../data/types';
import { BROKERS } from '../data/verifiedData';

export interface PairwiseComparisonResult {
  choiceVal: number | null;
  competitorVal: number | null;
  absDiff: number | null;
  absDiffDisplay: string;
  pctDiff: number | null;
  pctDiffDisplay: string;
  status: 'Leading' | 'Matching' | 'Lagging' | 'Insufficient Data';
  advantageOwner: string;
}

export function formatSignedNumber(val: number, unit: string): string {
  const sign = val > 0 ? '+' : val < 0 ? '−' : '';
  const abs = Math.abs(val);
  const formatted =
    abs >= 1000
      ? abs.toLocaleString('en-IN', { maximumFractionDigits: 1 })
      : abs >= 10
      ? abs.toFixed(1)
      : abs.toFixed(2);
  if (unit === '₹ Crore') return `${sign}₹${formatted} Cr`;
  if (unit === '₹') return `${sign}₹${formatted}`;
  if (unit === '₹/year (+GST)') return `${sign}₹${formatted}/yr`;
  if (unit === '₹/order') return `${sign}₹${formatted}/order`;
  if (unit === '₹ (+GST)') return `${sign}₹${formatted}`;
  if (unit === 'Lakhs') return `${sign}${formatted} L`;
  if (unit === '%') return `${sign}${formatted} pp`;
  if (unit === '% p.a.') return `${sign}${formatted} pp`;
  return `${sign}${formatted} ${unit}`.trim();
}

export function compareChoiceVsCompetitor(
  choiceVal: number | null,
  competitorVal: number | null,
  competitorId: BrokerId,
  direction: ComparisonDirection,
  unit: string
): PairwiseComparisonResult {
  if (choiceVal === null || competitorVal === null) {
    return {
      choiceVal,
      competitorVal,
      absDiff: null,
      absDiffDisplay: 'Insufficient Data',
      pctDiff: null,
      pctDiffDisplay: 'N/A',
      status: 'Insufficient Data',
      advantageOwner: 'Insufficient Data',
    };
  }

  const absDiff = choiceVal - competitorVal;
  const absDiffDisplay = Math.abs(absDiff) < 0.005 ? '0 (Parity)' : formatSignedNumber(absDiff, unit);

  // Percentage difference only where mathematically appropriate (positive non-zero denominator, non-percentage-point rate or valid base)
  let pctDiff: number | null = null;
  let pctDiffDisplay = 'N/A (Non-positive base)';

  if (competitorVal > 0) {
    pctDiff = ((choiceVal - competitorVal) / competitorVal) * 100;
    const sign = pctDiff > 0 ? '+' : pctDiff < 0 ? '−' : '';
    pctDiffDisplay = `${sign}${Math.abs(pctDiff).toFixed(1)}%`;
  } else if (competitorVal === 0 && choiceVal === 0) {
    pctDiff = 0;
    pctDiffDisplay = '0.0% (Parity)';
  } else if (competitorVal === 0) {
    pctDiffDisplay = 'N/A (₹0 Peer Base)';
  }

  let status: PairwiseComparisonResult['status'] = 'Matching';
  let advantageOwner = 'Parity';

  if (Math.abs(absDiff) < 0.005) {
    status = 'Matching';
    advantageOwner = 'Parity (Choice & ' + BROKERS[competitorId].shortName + ')';
  } else if (direction === 'higher-better') {
    if (absDiff > 0) {
      status = 'Leading';
      advantageOwner = 'Choice';
    } else {
      status = 'Lagging';
      advantageOwner = BROKERS[competitorId].shortName;
    }
  } else if (direction === 'lower-better') {
    if (absDiff < 0) {
      status = 'Leading';
      advantageOwner = 'Choice';
    } else {
      status = 'Lagging';
      advantageOwner = BROKERS[competitorId].shortName;
    }
  }

  return {
    choiceVal,
    competitorVal,
    absDiff,
    absDiffDisplay,
    pctDiff,
    pctDiffDisplay,
    status,
    advantageOwner,
  };
}

export function getBestCompetitorForMetric(
  values: Record<BrokerId, number | null>,
  direction: ComparisonDirection
): { brokerId: BrokerId | null; value: number | null } {
  const peers: BrokerId[] = ['zerodha', 'groww', 'angelone', 'upstox'];
  let bestId: BrokerId | null = null;
  let bestVal: number | null = null;

  for (const id of peers) {
    const v = values[id];
    if (v === null) continue;
    if (bestVal === null) {
      bestVal = v;
      bestId = id;
    } else if (direction === 'higher-better' && v > bestVal) {
      bestVal = v;
      bestId = id;
    } else if (direction === 'lower-better' && v < bestVal) {
      bestVal = v;
      bestId = id;
    }
  }
  return { brokerId: bestId, value: bestVal };
}

export function statusBadgeStyle(status: CompetitiveStatus | 'Leading' | 'Matching' | 'Lagging'): string {
  switch (status) {
    case 'Competitive Leader':
    case 'Leading':
      return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    case 'Competitive':
      return 'bg-blue-50 text-blue-700 border-blue-200';
    case 'At Par':
    case 'Matching':
      return 'bg-slate-100 text-slate-700 border-slate-200';
    case 'Needs Improvement':
      return 'bg-amber-50 text-amber-800 border-amber-200';
    case 'Significant Gap':
    case 'Lagging':
      return 'bg-rose-50 text-rose-700 border-rose-200';
    case 'Insufficient Data':
    default:
      return 'bg-zinc-100 text-zinc-600 border-zinc-200';
  }
}
