import React from 'react';
import { motion } from 'motion/react';
import { TrendingUp, TrendingDown, Minus, Info } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface MetricCardProps {
  label: string;
  value: string | number;
  change?: string | number;
  changeType?: 'positive' | 'negative' | 'neutral';
  sublabel?: string;
  icon?: React.ReactNode;
  delay?: number;
  infoTooltip?: string;
  className?: string;
  onClick?: () => void;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  label,
  value,
  change,
  changeType,
  sublabel,
  icon,
  delay = 0,
  infoTooltip,
  className,
  onClick,
}) => {
  // Auto-detect change tone if not explicitly passed
  let tone: 'positive' | 'negative' | 'neutral' = changeType || 'neutral';
  if (!changeType && typeof change === 'string') {
    if (change.startsWith('+') || change.includes('▲')) tone = 'positive';
    else if (change.startsWith('-') || change.includes('▼')) tone = 'negative';
  }

  const Tag = onClick ? motion.button : motion.div;

  return (
    <Tag
      onClick={onClick}
      className={cn(
        'card p-4 sm:p-5 card-hover text-left w-full relative overflow-hidden',
        onClick && 'cursor-pointer',
        className
      )}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Specular light line */}
      <div
        className="absolute inset-x-0 top-0 h-[1px] pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.12) 30%, rgba(255, 255, 255, 0.12) 70%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      <div className="flex items-start justify-between gap-2 mb-2.5">
        <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-3)]">
          <span>{label}</span>
          {infoTooltip && (
            <span title={infoTooltip} className="cursor-help text-[var(--text-4)] hover:text-[var(--text-2)]">
              <Info className="w-3 h-3" />
            </span>
          )}
        </div>

        {icon && (
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
            style={{
              background: 'var(--brand-muted)',
              color: 'var(--brand)',
              border: '1px solid var(--border-brand)',
            }}
          >
            {icon}
          </div>
        )}
      </div>

      <div className="text-2xl sm:text-3xl font-black tracking-tight font-tabular text-[var(--text-1)]">
        {value}
      </div>

      {(change !== undefined || sublabel) && (
        <div className="flex items-center flex-wrap gap-2 mt-2 pt-1">
          {change !== undefined && (
            <span
              className={cn(
                'badge font-tabular',
                tone === 'positive' && 'badge-pos',
                tone === 'negative' && 'badge-neg',
                tone === 'neutral' && 'badge-muted'
              )}
            >
              {tone === 'positive' && <TrendingUp className="w-3 h-3" />}
              {tone === 'negative' && <TrendingDown className="w-3 h-3" />}
              {tone === 'neutral' && <Minus className="w-3 h-3" />}
              <span>{change}</span>
            </span>
          )}

          {sublabel && (
            <span className="text-[11px] text-[var(--text-3)] truncate">
              {sublabel}
            </span>
          )}
        </div>
      )}
    </Tag>
  );
};
