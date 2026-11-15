import React from 'react';
import { motion, HTMLMotionProps } from 'motion/react';
import { cn } from '@/lib/utils';

export interface ANCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glass?: boolean;
  onClick?: () => void;
  style?: React.CSSProperties;
}

export const ANCard: React.FC<ANCardProps> = ({
  children,
  className,
  hover = false,
  glass = false,
  onClick,
  style,
}) => {
  const base = glass ? 'glass-card' : 'card';

  if (onClick) {
    return (
      <motion.button
        type="button"
        className={cn(
          base,
          'card-hover cursor-pointer text-left overflow-hidden relative w-full block',
          className
        )}
        style={style}
        onClick={onClick}
        whileHover={hover ? { y: -2 } : undefined}
        transition={{ duration: 0.18 }}
      >
        <div
          className="absolute inset-x-0 top-0 h-[1px] pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.12) 30%, rgba(255, 255, 255, 0.12) 70%, transparent 100%)',
          }}
          aria-hidden="true"
        />
        {children}
      </motion.button>
    );
  }

  return (
    <motion.div
      className={cn(
        base,
        hover && 'card-hover',
        'overflow-hidden relative',
        className
      )}
      style={style}
      whileHover={hover ? { y: -2 } : undefined}
      transition={{ duration: 0.18 }}
    >
      <div
        className="absolute inset-x-0 top-0 h-[1px] pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.12) 30%, rgba(255, 255, 255, 0.12) 70%, transparent 100%)',
        }}
        aria-hidden="true"
      />
      {children}
    </motion.div>
  );
};

export interface KPICardProps {
  label: string;
  value: string | number;
  change?: string;
  positive?: boolean;
  negative?: boolean;
  icon?: React.ReactNode;
  delay?: number;
  className?: string;
}

export const KPICard: React.FC<KPICardProps> = ({
  label,
  value,
  change,
  positive,
  negative,
  icon,
  delay = 0,
  className,
}) => {
  return (
    <motion.div
      className={cn("card p-4 sm:p-5 card-hover relative overflow-hidden", className)}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Specular line */}
      <div
        className="absolute inset-x-0 top-0 h-[1px] pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.12) 30%, rgba(255, 255, 255, 0.12) 70%, transparent 100%)',
        }}
        aria-hidden="true"
      />
      <div className="flex items-start justify-between mb-3">
        <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-3)' }}>
          {label}
        </span>
        {icon && (
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{ background: 'var(--brand-muted)' }}
          >
            <span style={{ color: 'var(--brand)' }}>{icon}</span>
          </div>
        )}
      </div>
      <div className="text-2xl font-black tracking-tight font-tabular" style={{ color: 'var(--text-1)' }}>
        {value}
      </div>
      {change && (
        <div
          className="text-xs font-semibold mt-1 font-tabular"
          style={{ color: positive ? 'var(--positive-text)' : negative ? 'var(--negative-text)' : 'var(--text-3)' }}
        >
          {change}
        </div>
      )}
    </motion.div>
  );
};
