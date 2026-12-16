import React from 'react';

interface Props {
  number: string;
  title: string;
  subtitle: string;
}

export const SectionHeader: React.FC<Props> = ({ number, title, subtitle }) => {
  return (
    <div className="border-b border-slate-200 pb-4">
      <div className="flex items-center gap-2.5">
        <span className="font-mono-num rounded bg-slate-900 px-2 py-0.5 text-xs font-semibold text-white">
          {number}
        </span>
        <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">{title}</h2>
      </div>
      <p className="mt-1.5 text-sm text-slate-600">{subtitle}</p>
    </div>
  );
};
