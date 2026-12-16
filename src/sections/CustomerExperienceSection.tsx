import React, { useMemo, useState } from 'react';
import { AlertTriangle, Upload } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  BROKERS,
  CUSTOMER_METRICS,
  CUSTOMER_SENTIMENT,
  VERIFIED_PUBLIC_REVIEWS,
} from '../data/verifiedData';
import { PublicReviewRecord } from '../data/types';
import { analyzeReviews, parseReviewCsv } from '../utils/reviewAnalyzer';
import { SectionHeader } from '../components/SectionHeader';
import { SectionInsights } from '../components/SectionInsights';

const ratingChartData = [
  { name: 'Choice FinX', rating: 4.1, fill: '#1D4ED8' },
  { name: 'Upstox', rating: 4.3, fill: '#64748B' },
  { name: 'Zerodha Kite', rating: 4.4, fill: '#64748B' },
  { name: 'Angel One', rating: 4.4, fill: '#64748B' },
  { name: 'Groww', rating: 4.8, fill: '#059669' },
];

const complaintRateData = [
  { name: 'Choice (FY26)', rate: 0.1021, fill: '#E11D48' },
  { name: 'Choice (FY25)', rate: 0.1106, fill: '#FB7185' },
  { name: 'Upstox (FY26)', rate: 0.0431, fill: '#64748B' },
  { name: 'Angel One (FY26)', rate: 0.0159, fill: '#059669' },
  { name: 'Groww (FY26)', rate: 0.0113, fill: '#059669' },
  { name: 'Zerodha (FY26)', rate: 0.0107, fill: '#059669' },
];

export const CustomerExperienceSection: React.FC = () => {
  const [cxTab, setCxTab] = useState<'ratings' | 'complaints' | 'analyzer' | 'themes'>('ratings');
  const [uploadedReviews, setUploadedReviews] = useState<PublicReviewRecord[]>([]);
  const [csvStatus, setCsvStatus] = useState<string>('');

  const allReviews = useMemo(
    () => [...VERIFIED_PUBLIC_REVIEWS, ...uploadedReviews],
    [uploadedReviews]
  );

  const analysis = useMemo(() => analyzeReviews(allReviews), [allReviews]);

  const builtInCount = VERIFIED_PUBLIC_REVIEWS.length;
  const uploadedCount = uploadedReviews.length;
  const choiceSampleCount = allReviews.filter((r) => r.brokerId === 'choice').length;

  const handleCsvUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      const parsed = parseReviewCsv(text);
      if (parsed.length === 0) {
        setCsvStatus('No valid rows found. Use CSV columns: source_url,platform,date,rating,review_text,broker');
      } else {
        setUploadedReviews(parsed);
        setCsvStatus(
          `Imported ${parsed.length} uploaded reviews from ${file.name}. Total analyzed: ${builtInCount} built-in + ${parsed.length} uploaded = ${builtInCount + parsed.length}.`
        );
      }
    };
    reader.readAsText(file);
  };

  return (
    <section id="sec-cx" className="scroll-mt-20 lg:scroll-mt-8 space-y-6">
      <SectionHeader
        number="07"
        title="Customer Experience and Review Analysis"
        subtitle="App store ratings, exchange complaint numbers, and a transparent review analyzer for public feedback."
      />

      {/* Statistical Representativeness Caveat */}
      <div className="flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50/70 p-3.5 text-xs text-amber-950">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
        <div>
          <strong>Important Data Note:</strong> Public app reviews and small Trustpilot samples (8–57 reviews) do not represent all customers because unhappy users post more often. Always look at review sample sizes alongside official NSE complaint numbers.
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-1.5 border-b border-slate-200 pb-3">
        {[
          { id: 'ratings' as const, label: '1. App Ratings & Sample Sizes' },
          { id: 'complaints' as const, label: '2. NSE Complaints (Exact Numbers)' },
          { id: 'analyzer' as const, label: `3. Review Analyzer & CSV (${analysis.totalReviews})` },
          { id: 'themes' as const, label: '4. Curated Qualitative Themes' },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setCxTab(t.id)}
            className={`rounded px-3 py-1.5 text-xs font-semibold cursor-pointer ${
              cxTab === t.id
                ? 'bg-slate-900 text-white'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB 1: App Ratings */}
      {cxTab === 'ratings' && (
        <div className="grid gap-5 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 rounded-lg border border-slate-200 bg-white p-5">
            <h3 className="text-sm font-bold text-slate-900">Google Play Store Rating (Out of 5.0 ★)</h3>
            <p className="mb-3 text-xs text-slate-500">Higher stars mean better mobile app satisfaction.</p>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ratingChartData} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#334155' }} />
                  <YAxis domain={[0, 5]} tick={{ fontSize: 11, fill: '#64748B' }} />
                  <Tooltip formatter={(v: number) => [`${v.toFixed(1)} ★`, 'Rating']} />
                  <Bar dataKey="rating" radius={[4, 4, 0, 0]}>
                    {ratingChartData.map((e, i) => (
                      <Cell key={i} fill={e.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="lg:col-span-7 overflow-x-auto rounded-lg border border-slate-200 bg-white">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-500 uppercase">
                  <th className="px-4 py-3">Broker</th>
                  <th className="px-4 py-3">Play Store</th>
                  <th className="px-4 py-3">Reviews &amp; Downloads</th>
                  <th className="px-4 py-3">Trustpilot (Small Sample)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {CUSTOMER_METRICS.map((m) => (
                  <tr key={m.brokerId} className={m.brokerId === 'choice' ? 'bg-blue-50/40' : ''}>
                    <td className="px-4 py-3 font-semibold text-slate-900">{BROKERS[m.brokerId].shortName}</td>
                    <td className="px-4 py-3 font-mono-num font-bold text-slate-900">{m.playStoreRatingDisplay}</td>
                    <td className="px-4 py-3 text-slate-700">
                      {m.playStoreReviews} · <span className="text-slate-500">{m.playStoreDownloads}</span>
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {m.trustpilotRating !== null ? `${m.trustpilotRating} ★ (${m.trustpilotReviews})` : 'Insufficient Data'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: NSE Complaints with Exact Denominators */}
      {cxTab === 'complaints' && (
        <div className="grid gap-5 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 rounded-lg border border-slate-200 bg-white p-5">
            <h3 className="text-sm font-bold text-slate-900">NSE Complaint Rate (% — Lower Is Better)</h3>
            <p className="mb-3 text-xs text-slate-500">Share of active customers who filed a formal NSE complaint.</p>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={complaintRateData} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#334155' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#64748B' }} unit="%" />
                  <Tooltip formatter={(v: number) => [`${v.toFixed(4)}%`, 'Complaint Rate']} />
                  <Bar dataKey="rate" radius={[4, 4, 0, 0]}>
                    {complaintRateData.map((e, i) => (
                      <Cell key={i} fill={e.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="lg:col-span-7 overflow-x-auto rounded-lg border border-slate-200 bg-white">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-500 uppercase">
                  <th className="px-4 py-3">Broker</th>
                  <th className="px-4 py-3">FY25 Complaints / Clients</th>
                  <th className="px-4 py-3">FY26 Complaints / Clients</th>
                  <th className="px-4 py-3">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {CUSTOMER_METRICS.map((m) => (
                  <tr key={m.brokerId} className={m.brokerId === 'choice' ? 'bg-blue-50/40' : ''}>
                    <td className="px-4 py-3 font-semibold text-slate-900">{BROKERS[m.brokerId].shortName}</td>
                    <td className="px-4 py-3 font-mono-num">
                      {m.nseComplaintsFY25 !== null && m.nseActiveClientsFY25 !== null ? (
                        <div>
                          <div className="font-semibold text-slate-900">
                            {m.nseComplaintsFY25.toLocaleString('en-IN')} / {m.nseActiveClientsFY25.toLocaleString('en-IN')}
                          </div>
                          <div className={m.brokerId === 'choice' ? 'font-bold text-rose-600' : 'text-slate-600'}>
                            {m.nseComplaintRateFY25Pct?.toFixed(4)}%
                          </div>
                        </div>
                      ) : (
                        'Insufficient Data'
                      )}
                    </td>
                    <td className="px-4 py-3 font-mono-num">
                      {m.nseComplaintsFY26 !== null && m.nseActiveClientsFY26 !== null ? (
                        <div>
                          <div className="font-semibold text-slate-900">
                            {m.nseComplaintsFY26.toLocaleString('en-IN')} / {m.nseActiveClientsFY26.toLocaleString('en-IN')}
                          </div>
                          <div className={m.brokerId === 'choice' ? 'font-bold text-rose-600' : 'text-slate-600'}>
                            {m.nseComplaintRateFY26Pct?.toFixed(4)}%
                          </div>
                        </div>
                      ) : (
                        'Insufficient Data'
                      )}
                    </td>
                    <td className="px-4 py-3 text-slate-600">{m.nseResolutionNote}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: Observed Public Review Analyzer & CSV Upload */}
      {cxTab === 'analyzer' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-4">
            <div className="text-xs space-y-1">
              <div className="font-bold text-slate-900">Observed Public Review Classifier (Rating &amp; Keyword Rules)</div>
              <div className="text-slate-600">
                Built-in sample: <strong>{builtInCount} reviews</strong> · Uploaded by user: <strong>{uploadedCount} reviews</strong> · Choice reviews in sample: <strong>{choiceSampleCount}</strong>.
              </div>
              <div className="text-slate-500">
                Method: Classifies sentiment using star ratings (4–5★ Positive, 1–2★ Negative, 3★ Neutral) and simple keyword-matching rules—not a machine-learning or advanced NLP model. Upload a CSV with columns <code className="text-slate-800">source_url,platform,date,rating,review_text,broker</code> to analyze more reviews.
              </div>
              {csvStatus && <div className="font-medium text-blue-700">{csvStatus}</div>}
            </div>
            <label className="inline-flex items-center gap-1.5 rounded border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer shrink-0">
              <Upload className="h-3.5 w-3.5" />
              Upload Reviews CSV
              <input type="file" accept=".csv" onChange={handleCsvUpload} className="hidden" />
            </label>
          </div>

          {/* Small-Sample Warning */}
          {uploadedCount === 0 && (
            <div className="rounded border border-amber-200 bg-amber-50/60 px-4 py-2.5 text-xs text-amber-950">
              <strong>Small Sample Notice:</strong> Only {choiceSampleCount} built-in Choice sample reviews are loaded right now. Two reviews do not represent Choice&apos;s overall customer base—upload a larger CSV file to run broader checks.
            </div>
          )}

          {/* Summary Counts */}
          <div className="grid gap-3 sm:grid-cols-4 text-xs">
            <div className="rounded-lg border border-slate-200 bg-white p-3.5">
              <div className="text-slate-500">Total Records Analyzed</div>
              <div className="mt-1 font-mono-num text-xl font-bold text-slate-900">
                {analysis.totalReviews} ({builtInCount} built-in + {uploadedCount} uploaded)
              </div>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50/40 p-3.5">
              <div className="text-emerald-800">Positive</div>
              <div className="mt-1 font-mono-num text-xl font-bold text-emerald-900">
                {analysis.positiveCount} ({analysis.positivePct}%)
              </div>
            </div>
            <div className="rounded-lg border border-rose-200 bg-rose-50/40 p-3.5">
              <div className="text-rose-800">Negative</div>
              <div className="mt-1 font-mono-num text-xl font-bold text-rose-900">
                {analysis.negativeCount} ({analysis.negativePct}%)
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
              <div className="text-slate-600">Neutral</div>
              <div className="mt-1 font-mono-num text-xl font-bold text-slate-800">
                {analysis.neutralCount} ({analysis.neutralPct}%)
              </div>
            </div>
          </div>

          {/* Sample Reviews List */}
          <div className="space-y-2.5">
            {analysis.reviews.map((rev) => (
              <div key={rev.id} className="rounded-lg border border-slate-200 bg-white p-4 text-xs space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-slate-900">{BROKERS[rev.brokerId].shortName}</span>
                    <span className="text-slate-500">{rev.platform} · {rev.date}</span>
                    {rev.rating !== null && (
                      <span className="font-mono-num font-semibold text-slate-800">{rev.rating} / 5 ★</span>
                    )}
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-600">
                      {rev.isBuiltInSample ? 'Built-in sample' : 'User CSV upload'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded px-2 py-0.5 text-[10px] font-bold ${
                        rev.sentiment === 'Positive'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : rev.sentiment === 'Negative'
                          ? 'bg-rose-50 text-rose-700 border border-rose-200'
                          : 'bg-slate-100 text-slate-700 border border-slate-200'
                      }`}
                    >
                      {rev.sentiment}
                    </span>
                    <span className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-medium text-slate-700">
                      {rev.category}
                    </span>
                  </div>
                </div>
                <p className="text-slate-700 leading-relaxed">&ldquo;{rev.reviewText}&rdquo;</p>
                <div className="text-[11px] text-slate-400">Source: {rev.sourceUrl}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: Manually Curated Qualitative Themes */}
      {cxTab === 'themes' && (
        <div className="space-y-3">
          <div className="rounded border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-700">
            <strong>Curated Themes vs Observed Reviews:</strong> This table summarizes common feedback themes gathered manually from Play Store, MouthShut, Justdial, G2, and Trustpilot. It is not automatically generated from the review analyzer in Tab 3.
          </div>
          <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-500 uppercase">
                  <th className="px-4 py-3 min-w-[110px]">Broker</th>
                  <th className="px-4 py-3 min-w-[200px]">What Customers Like</th>
                  <th className="px-4 py-3 min-w-[210px]">Common Complaints &amp; Tech Issues</th>
                  <th className="px-4 py-3 min-w-[180px]">Sign-Up &amp; Support</th>
                  <th className="px-4 py-3 min-w-[190px]">Lesson for Choice</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {CUSTOMER_SENTIMENT.map((prof) => (
                  <tr key={prof.brokerId} className={`align-top ${prof.brokerId === 'choice' ? 'bg-blue-50/30' : ''}`}>
                    <td className="px-4 py-3.5 font-bold text-slate-900">
                      {BROKERS[prof.brokerId].shortName}
                      <div className="mt-1 text-[10px] font-normal text-slate-400">{prof.sources}</div>
                    </td>
                    <td className="px-4 py-3.5 text-slate-700">
                      <ul className="space-y-1">
                        {prof.strengthsPraised.map((s, idx) => (
                          <li key={idx}>• {s}</li>
                        ))}
                      </ul>
                    </td>
                    <td className="px-4 py-3.5 text-slate-700">
                      <ul className="space-y-1">
                        {prof.recurringComplaints.map((c, idx) => (
                          <li key={idx}>• {c}</li>
                        ))}
                      </ul>
                    </td>
                    <td className="px-4 py-3.5 text-slate-600 space-y-1">
                      <div><strong>Sign-up:</strong> {prof.onboardingFeedback}</div>
                      <div><strong>Support:</strong> {prof.supportFeedback}</div>
                      <div><strong>Stability:</strong> {prof.techStabilityFeedback}</div>
                    </td>
                    <td className="px-4 py-3.5 font-medium text-slate-800">{prof.whatChoiceCanLearn}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <SectionInsights
        findings={[
          'Choice FinX holds a 4.1★ Play Store rating (~22.9K reviews) vs 4.8★ at Groww (26.1L reviews), 4.4★ at Zerodha & Angel One (19.7L reviews), and 4.3★ at Upstox (501K reviews).',
          'Official NSE records show Choice’s complaint rate (0.1106% FY25; 0.1021% FY26) is 6.4x–9.5x higher than Angel One (0.0159%), Groww (0.0113%), and Zerodha (0.0107%).',
          'Built-in sample reviews and curated feedback themes highlight billing clarity and morning app freezes as Choice’s main customer pain points.',
        ]}
        competitiveGap="−0.2★ to −0.7★ app rating gap vs competitors and 6.4x–9.5x higher NSE formal complaint rate."
        recommendation="Show exact brokerage fees before every order, review sales team scripts, and fix morning-open app freezes."
      />
    </section>
  );
};
