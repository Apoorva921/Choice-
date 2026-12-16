import React from 'react';

interface Props {
  findings: string[];
  competitiveGap: string;
  recommendation?: string;
}

export const SectionInsights: React.FC<Props> = ({
  findings,
  competitiveGap,
  recommendation,
}) => {
  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <div className="rounded-lg border border-slate-200 bg-white p-5 lg:col-span-6">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Key Findings
        </h3>
        <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-700">
          {findings.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-4 lg:col-span-6">
        <div className="flex-1 rounded-lg border border-rose-200 bg-rose-50/40 p-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-rose-800">
            Competitive Gap for Choice
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-800">{competitiveGap}</p>
        </div>

        {recommendation && (
          <div className="flex-1 rounded-lg border border-emerald-200 bg-emerald-50/40 p-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-800">
              Recommended Action
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-800">{recommendation}</p>
          </div>
        )}
      </div>
    </div>
  );
};
