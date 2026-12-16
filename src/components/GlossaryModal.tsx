import React from 'react';
import { BookOpen, X } from 'lucide-react';

interface Props {
  open: boolean;
  onClose: () => void;
}

const TERMS = [
  {
    term: 'Active Clients (NSE)',
    meaning: 'People who actually bought or sold at least once on the stock exchange in the last 12 months—not just people who signed up and never traded.',
  },
  {
    term: 'Revenue vs Net Profit (PAT)',
    meaning: 'Revenue is total money coming into the company. Net Profit (PAT) is what is left after paying salaries, offices, tech, and taxes.',
  },
  {
    term: 'Profit Margin (%)',
    meaning: 'How many rupees of pure profit the company keeps out of every ₹100 of sales.',
  },
  {
    term: 'Delivery vs Intraday',
    meaning: 'Delivery means buying shares and keeping them for days or years. Intraday means buying and selling on the very same day.',
  },
  {
    term: 'MTF (Pay Later / Margin Funding)',
    meaning: 'A short-term loan from the broker so you can buy more shares than your cash allows. Brokers charge yearly interest (14.6%–18.25%).',
  },
  {
    term: 'AMC (Annual Maintenance Charge)',
    meaning: 'A yearly fee to keep your Demat (share-storage) account active. Groww charges ₹0; Choice charges ₹200/yr after Year 1.',
  },
  {
    term: 'DP Charges',
    meaning: 'A small flat fee (~₹10 to ₹20) charged whenever you sell shares out of your Demat account.',
  },
  {
    term: 'CBAs / APs (Local Partners)',
    meaning: 'Registered neighborhood financial agents (Choice Business Associates / Authorised Persons) who help customers invest in person.',
  },
];

export const GlossaryModal: React.FC<Props> = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs">
      <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-xl">
        <div className="sticky top-0 flex items-center justify-between border-b border-slate-100 bg-white px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <BookOpen className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Plain-English Finance Glossary</h3>
              <p className="text-xs text-slate-500">Every term used in this dashboard explained in one sentence</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:bg-slate-50 hover:text-slate-900 cursor-pointer"
            aria-label="Close glossary"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="grid gap-3 p-6 sm:grid-cols-2">
          {TERMS.map((t) => (
            <div key={t.term} className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5">
              <div className="text-xs font-bold text-blue-800">{t.term}</div>
              <p className="mt-1 text-xs leading-relaxed text-slate-700">{t.meaning}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
