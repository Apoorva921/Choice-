import { PublicReviewRecord } from '../data/types';

export type SentimentLabel = 'Positive' | 'Negative' | 'Neutral';

export type ComplaintCategory =
  | 'Pricing & Hidden Fees'
  | 'App Stability & Tech'
  | 'Customer Support'
  | 'RM / Advisory Disputes'
  | 'Onboarding & KYC'
  | 'General / Positive';

export interface AnalyzedReview extends PublicReviewRecord {
  sentiment: SentimentLabel;
  category: ComplaintCategory;
}

export interface ReviewAnalysisSummary {
  totalReviews: number;
  positiveCount: number;
  negativeCount: number;
  neutralCount: number;
  positivePct: number;
  negativePct: number;
  neutralPct: number;
  categoryBreakdown: { category: ComplaintCategory; count: number }[];
  reviews: AnalyzedReview[];
}

const NEGATIVE_WORDS = [
  'loss',
  'reduced',
  'stopped responding',
  'crash',
  'freeze',
  'lag',
  'glitch',
  'hidden',
  'unexpected',
  'delay',
  'worst',
  'bad',
  'fraud',
  'dispute',
  'unresponsive',
  'slow',
  'rejected',
  'problem',
  'issue',
];

const POSITIVE_WORDS = [
  'great',
  'responsive',
  'smooth',
  'clean',
  'fast',
  'easy',
  'worth',
  'nice',
  'good',
  'excellent',
  'reliable',
  'best',
  'love',
  'helpful',
];

export function classifySentiment(rating: number | null, text: string): SentimentLabel {
  if (rating !== null && !Number.isNaN(rating)) {
    if (rating >= 4) return 'Positive';
    if (rating <= 2) return 'Negative';
    return 'Neutral';
  }
  const lower = text.toLowerCase();
  const negHits = NEGATIVE_WORDS.filter((w) => lower.includes(w)).length;
  const posHits = POSITIVE_WORDS.filter((w) => lower.includes(w)).length;
  if (posHits > negHits) return 'Positive';
  if (negHits > posHits) return 'Negative';
  return 'Neutral';
}

export function classifyComplaintCategory(text: string, sentiment: SentimentLabel): ComplaintCategory {
  const t = text.toLowerCase();
  if (t.includes('brokerage') || t.includes('charge') || t.includes('fee') || t.includes('amc') || t.includes('hidden') || t.includes('lot')) {
    return 'Pricing & Hidden Fees';
  }
  if (t.includes('rm') || t.includes('advisor') || t.includes('manage') || t.includes('someone else') || t.includes('pms')) {
    return 'RM / Advisory Disputes';
  }
  if (t.includes('crash') || t.includes('freeze') || t.includes('lag') || t.includes('glitch') || t.includes('slow') || t.includes('sync')) {
    return 'App Stability & Tech';
  }
  if (t.includes('kyc') || t.includes('onboard') || t.includes('account opening')) {
    return 'Onboarding & KYC';
  }
  if (t.includes('support') || t.includes('respond') || t.includes('ticket') || t.includes('call') || t.includes('help')) {
    return sentiment === 'Positive' ? 'General / Positive' : 'Customer Support';
  }
  return sentiment === 'Positive' ? 'General / Positive' : 'Customer Support';
}

export function analyzeReviews(records: PublicReviewRecord[]): ReviewAnalysisSummary {
  const analyzed: AnalyzedReview[] = records.map((rec) => {
    const sentiment = classifySentiment(rec.rating, rec.reviewText);
    const category = classifyComplaintCategory(rec.reviewText, sentiment);
    return { ...rec, sentiment, category };
  });

  const total = analyzed.length;
  const positiveCount = analyzed.filter((r) => r.sentiment === 'Positive').length;
  const negativeCount = analyzed.filter((r) => r.sentiment === 'Negative').length;
  const neutralCount = analyzed.filter((r) => r.sentiment === 'Neutral').length;

  const catMap = new Map<ComplaintCategory, number>();
  for (const r of analyzed) {
    catMap.set(r.category, (catMap.get(r.category) || 0) + 1);
  }

  const categoryBreakdown = Array.from(catMap.entries())
    .map(([category, count]) => ({ category, count }))
    .sort((a, b) => b.count - a.count);

  return {
    totalReviews: total,
    positiveCount,
    negativeCount,
    neutralCount,
    positivePct: total > 0 ? +((positiveCount / total) * 100).toFixed(1) : 0,
    negativePct: total > 0 ? +((negativeCount / total) * 100).toFixed(1) : 0,
    neutralPct: total > 0 ? +((neutralCount / total) * 100).toFixed(1) : 0,
    categoryBreakdown,
    reviews: analyzed,
  };
}

/**
 * Parses CSV with expected headers:
 * source_url,platform,date,rating,review_text (optional: broker)
 */
export function parseReviewCsv(csvText: string): PublicReviewRecord[] {
  const lines = csvText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length < 2) return [];

  const splitCsvLine = (line: string): string[] => {
    const result: string[] = [];
    let current = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"' && line[i + 1] === '"') {
        current += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = !inQuotes;
      } else if (ch === ',' && !inQuotes) {
        result.push(current.trim());
        current = '';
      } else {
        current += ch;
      }
    }
    result.push(current.trim());
    return result;
  };

  const headers = splitCsvLine(lines[0]).map((h) => h.toLowerCase());
  const idxUrl = headers.indexOf('source_url');
  const idxPlatform = headers.indexOf('platform');
  const idxDate = headers.indexOf('date');
  const idxRating = headers.indexOf('rating');
  const idxText = headers.indexOf('review_text');
  const idxBroker = headers.indexOf('broker');

  if (idxText === -1) return [];

  const records: PublicReviewRecord[] = [];
  for (let i = 1; i < lines.length; i++) {
    const cols = splitCsvLine(lines[i]);
    const text = cols[idxText] || '';
    if (!text) continue;
    const rawRating = idxRating >= 0 ? Number(cols[idxRating]) : NaN;
    const rawBroker = (idxBroker >= 0 ? cols[idxBroker] : 'choice').toLowerCase();
    const brokerId =
      rawBroker === 'zerodha' || rawBroker === 'groww' || rawBroker === 'angelone' || rawBroker === 'upstox'
        ? rawBroker
        : 'choice';

    records.push({
      id: `csv-${i}-${Date.now()}`,
      brokerId,
      platform: (idxPlatform >= 0 && cols[idxPlatform]) || 'CSV Import',
      date: (idxDate >= 0 && cols[idxDate]) || 'Unspecified Date',
      rating: !Number.isNaN(rawRating) && rawRating > 0 ? rawRating : null,
      reviewText: text,
      sourceUrl: (idxUrl >= 0 && cols[idxUrl]) || 'User Uploaded CSV',
    });
  }
  return records;
}
