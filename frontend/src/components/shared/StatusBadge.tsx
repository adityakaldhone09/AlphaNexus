import React from 'react';
import { cn } from '@/lib/utils';

export interface StatusBadgeProps {
  status: 'active' | 'success' | 'warning' | 'error' | 'pending' | 'verified' | 'neutral' | string;
  label?: string;
  pulse?: boolean;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  label,
  pulse = false,
  className,
}) => {
  const normalized = status.toLowerCase();

  let dotColor = 'bg-[var(--text-4)]';
  let badgeClass = 'badge-muted';
  let displayLabel = label || status;

  if (normalized === 'active' || normalized === 'ready' || normalized === 'operational' || normalized === 'processed') {
    dotColor = 'bg-[var(--positive)]';
    badgeClass = 'badge-pos';
    displayLabel = label || 'Operational';
  } else if (normalized === 'verified' || normalized === 'high_confidence') {
    dotColor = 'bg-[var(--lime)]';
    badgeClass = 'badge-lime';
    displayLabel = label || 'Verified';
  } else if (normalized === 'warning' || normalized === 'ambiguous' || normalized === 'medium_confidence') {
    dotColor = 'bg-amber-400';
    badgeClass = 'badge border-amber-500/30 text-amber-500 bg-amber-500/10';
    displayLabel = label || 'Review Needed';
  } else if (normalized === 'error' || normalized === 'failed' || normalized === 'rejected') {
    dotColor = 'bg-[var(--negative)]';
    badgeClass = 'badge-neg';
    displayLabel = label || 'Failed';
  } else if (normalized === 'pending' || normalized === 'processing') {
    dotColor = 'bg-[var(--brand)]';
    badgeClass = 'badge-brand';
    displayLabel = label || 'Processing';
  }

  return (
    <span className={cn('badge items-center gap-1.5', badgeClass, className)}>
      <span className="relative flex h-1.5 w-1.5 shrink-0">
        {pulse && (
          <span
            className={cn(
              'animate-ping absolute inline-flex h-full w-full rounded-full opacity-75',
              dotColor
            )}
          />
        )}
        <span className={cn('relative inline-flex rounded-full h-1.5 w-1.5', dotColor)} />
      </span>
      <span>{displayLabel}</span>
    </span>
  );
};
