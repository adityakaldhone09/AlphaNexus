import React from 'react';
import { cn } from '@/lib/utils';

export const Card: React.FC<{
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}> = ({ children, className = '', style }) => {
  return (
    <div
      className={cn('card overflow-hidden relative', className)}
      style={style}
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
      {children}
    </div>
  );
};

export const CardHeader: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => {
  return (
    <div
      className={cn('p-4 sm:p-5', className)}
      style={{ borderBottom: '1px solid var(--border)' }}
    >
      {children}
    </div>
  );
};

export const CardTitle: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => {
  return (
    <h3
      className={cn('text-sm sm:text-base font-bold tracking-tight', className)}
      style={{ color: 'var(--text-1)' }}
    >
      {children}
    </h3>
  );
};

export const CardDescription: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => {
  return (
    <p
      className={cn('text-xs mt-0.5', className)}
      style={{ color: 'var(--text-3)' }}
    >
      {children}
    </p>
  );
};

export const CardContent: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => {
  return <div className={cn('p-4 sm:p-5', className)}>{children}</div>;
};

export const CardFooter: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => {
  return (
    <div
      className={cn('p-3 sm:p-4 rounded-b-lg', className)}
      style={{
        background: 'var(--surface-2)',
        borderTop: '1px solid var(--border)',
      }}
    >
      {children}
    </div>
  );
};
