import React, { useState } from 'react';
import { Bot, Info, Loader2, Send } from 'lucide-react';
import { AnalystStructuredResponse } from '../data/types';
import { EXAMPLE_ANALYST_QUESTIONS, queryChoiceAnalyst } from '../utils/aiAnalystEngine';
import { SectionHeader } from '../components/SectionHeader';

interface ChatTurn {
  id: string;
  question: string;
  response: AnalystStructuredResponse;
}

export const AiAnalystSection: React.FC = () => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  // Clean empty state on load (no pre-populated fake conversation)
  const [history, setHistory] = useState<ChatTurn[]>([]);

  const submitQuestion = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || loading) return;
    setLoading(true);
    try {
      const res = await queryChoiceAnalyst(trimmed);
      setHistory((prev) => [
        ...prev.filter((item) => item.question.toLowerCase() !== trimmed.toLowerCase()),
        {
          id: `${Date.now()}`,
          question: trimmed,
          response: res,
        },
      ]);
      setInput('');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="sec-analyst" className="scroll-mt-20 lg:scroll-mt-8 space-y-6">
      <SectionHeader
        number="09"
        title="AI Business Analyst"
        subtitle="Ask business questions about Choice compared with competitors. Uses Google Gemini AI when available, or answers directly from verified project data."
      />

      {/* Quick Prompts & Input */}
      <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-4">
        <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
          Example Management Questions (Click Any Question)
        </div>
        <div className="flex flex-wrap gap-2">
          {EXAMPLE_ANALYST_QUESTIONS.map((q) => (
            <button
              key={q}
              disabled={loading}
              onClick={() => submitQuestion(q)}
              className="rounded border border-slate-200 bg-slate-50 px-3 py-1.5 text-left text-xs font-medium text-slate-700 hover:border-blue-400 hover:bg-blue-50 hover:text-blue-900 disabled:opacity-50 cursor-pointer"
            >
              {q}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            submitQuestion(input);
          }}
          className="flex gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a business question from Choice management's point of view..."
            className="flex-1 rounded border border-slate-300 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-50 cursor-pointer"
          >
            {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
            {loading ? 'Analyzing...' : 'Analyze'}
          </button>
        </form>
      </div>

      {/* Clean Empty State vs Responses */}
      {history.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center text-xs text-slate-500">
          <Bot className="mx-auto h-6 w-6 text-slate-400" />
          <div className="mt-2 font-semibold text-slate-700">Ask a Question to Start the Analysis</div>
          <p className="mt-1">
            Click any example question above or type your own question. Every answer checks Choice&apos;s position, competitor benchmarks, evidence, gaps, recommended actions, and KPIs.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {[...history].reverse().map((turn) => (
            <div key={turn.id} className="rounded-lg border border-slate-200 bg-white overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-5 py-3">
                <div>
                  <div className="text-xs font-bold text-slate-900">&ldquo;{turn.question}&rdquo;</div>
                  <div className="text-[11px] text-slate-500">{turn.response.queryMatched}</div>
                </div>
                <span
                  className={`rounded border px-2 py-0.5 text-[10px] font-semibold ${
                    turn.response.engineMode === 'gemini-live'
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                      : 'border-blue-200 bg-blue-50 text-blue-800'
                  }`}
                >
                  {turn.response.engineMode === 'gemini-live'
                    ? 'Live Gemini AI (Grounded)'
                    : 'Verified Data Engine (Fallback)'}
                </span>
              </div>

              {turn.response.engineMode === 'rule-fallback' && turn.response.fallbackReason && (
                <div className="flex items-start gap-2 border-b border-slate-200 bg-slate-50 px-5 py-2.5 text-[11px] text-slate-600">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600" />
                  <span>{turn.response.fallbackReason}</span>
                </div>
              )}

              <div className="grid gap-4 p-5 text-xs md:grid-cols-2">
                <div className="space-y-3">
                  <div>
                    <div className="font-bold uppercase tracking-wider text-blue-800">
                      1. Choice&apos;s Position &amp; 2. Competitor Comparison
                    </div>
                    <ul className="mt-1.5 space-y-1 text-slate-700 leading-relaxed">
                      <li>• <strong>Choice:</strong> {turn.response.choicePosition}</li>
                      {turn.response.competitorComparison.map((comp, idx) => (
                        <li key={idx}>
                          • <strong>{comp.competitor} ({comp.metric}):</strong> {comp.comparisonNote}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="font-bold uppercase tracking-wider text-slate-600">
                      3. Supporting Evidence
                    </div>
                    <ul className="mt-1.5 space-y-1 text-slate-700 leading-relaxed">
                      {turn.response.supportingEvidence.map((ev, i) => (
                        <li key={i}>• {ev}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="rounded border border-rose-200 bg-rose-50/40 p-3">
                    <div className="font-bold uppercase tracking-wider text-rose-800">
                      4. Competitive Gap
                    </div>
                    <p className="mt-1 text-slate-800 leading-relaxed">{turn.response.identifiedGap}</p>
                  </div>

                  <div className="rounded border border-emerald-200 bg-emerald-50/40 p-3">
                    <div className="font-bold uppercase tracking-wider text-emerald-800">
                      5. Recommended Action
                    </div>
                    <ul className="mt-1 space-y-1 text-slate-800 leading-relaxed">
                      <li>• <strong>Action:</strong> {turn.response.recommendedAction}</li>
                      <li>• <strong>Why Relevant to Choice:</strong> {turn.response.relevanceToChoice}</li>
                    </ul>
                  </div>

                  <div className="rounded border border-slate-200 bg-slate-50 p-3">
                    <div className="font-bold uppercase tracking-wider text-slate-600">
                      6. Key Metric to Track
                    </div>
                    <p className="mt-1 font-medium text-slate-900">{turn.response.kpiToMeasure}</p>
                  </div>

                  {turn.response.dataCaveat && (
                    <div className="rounded border border-slate-200 bg-slate-50 p-2.5 text-[11px] text-slate-600">
                      <strong>Data Caveat:</strong> {turn.response.dataCaveat}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
