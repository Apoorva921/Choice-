import React from 'react';
import { CompetitiveStatus } from '../data/types';
import { statusBadgeStyle } from '../utils/comparison';

interface Props {
  status: CompetitiveStatus | 'Leading' | 'Matching' | 'Lagging';
  size?: 'sm' | 'md';
}

export const ChoiceStatusBadge: React.FC<Props> = ({ status, size = 'sm' }) => {
  return (
    <span
      className={`inline-flex items-center rounded-full border font-medium whitespace-nowrap ${
        size === 'sm' ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-xs'
      } ${statusBadgeStyle(status)}`}
    >
      {status}
    </span>
  );
};
