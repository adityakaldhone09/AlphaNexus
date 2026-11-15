import React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'gain' | 'loss' | 'neutral' | 'brand' | 'warning' | 'outline' | 'terminal';
  size?: 'xs' | 'sm' | 'md';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'neutral',
  size = 'sm',
  className = '',
}) => {
  const sizes = {
    xs: 'text-[10px] px-1.5 py-0.5 font-medium',
    sm: 'text-xs px-2 py-0.5 font-medium',
    md: 'text-xs px-2.5 py-1 font-semibold',
  };

  const variants = {
    gain: 'badge-pos',
    loss: 'badge-neg',
    neutral: 'badge-muted',
    brand: 'badge-brand',
    warning: 'bg-amber-500/10 text-amber-500 border border-amber-500/30',
    outline: 'border border-[var(--border)] text-[var(--text-3)]',
    terminal: 'badge-lime font-mono text-[11px]',
  };

  return (
    <span className={cn('badge inline-flex items-center gap-1 rounded-md transition-colors', sizes[size], variants[variant], className)}>
      {children}
    </span>
  );
};
