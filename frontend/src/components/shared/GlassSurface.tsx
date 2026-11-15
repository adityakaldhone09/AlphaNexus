import React from 'react';
import { motion, HTMLMotionProps } from 'motion/react';
import { cn } from '@/lib/utils';

export interface GlassSurfaceProps extends HTMLMotionProps<'div'> {
  variant?: 'navbar' | 'card' | 'popover' | 'pill' | 'subtle';
  hoverEffect?: boolean;
  specular?: boolean;
  className?: string;
  children: React.ReactNode;
}

/**
 * Apple-inspired Liquid Glass Surface component.
 * Provides layered translucent glass with specular light reflection,
 * subtle border, and high-performance blur.
 */
export const GlassSurface: React.FC<GlassSurfaceProps> = ({
  variant = 'card',
  hoverEffect = false,
  specular = true,
  className,
  children,
  ...rest
}) => {
  const variantClass = {
    navbar: 'glass-navbar rounded-2xl',
    card: 'glass-card rounded-xl',
    popover: 'glass-popover rounded-xl',
    pill: 'glass rounded-full px-4 py-1.5',
    subtle: 'glass rounded-lg',
  }[variant];

  return (
    <motion.div
      className={cn(
        variantClass,
        hoverEffect && 'card-hover',
        'relative overflow-hidden',
        className
      )}
      {...rest}
    >
      {/* Specular highlight rim */}
      {specular && (
        <div
          className="absolute inset-x-0 top-0 h-[1px] pointer-events-none z-10"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, var(--glass-highlight) 30%, var(--glass-highlight) 70%, transparent 100%)',
          }}
          aria-hidden="true"
        />
      )}
      {children}
    </motion.div>
  );
};
