import React from 'react';
import { motion } from 'motion/react';

interface NavigationIndicatorProps {
  layoutId?: string;
  showDot?: boolean;
}

/**
 * NavigationIndicator renders the sliding Apple Liquid Glass active pill
 * with specular light rim and an Acid Lime focus indicator.
 */
export const NavigationIndicator: React.FC<NavigationIndicatorProps> = ({
  layoutId = 'liquid-nav-active-pill',
  showDot = true,
}) => {
  return (
    <>
      {/* Sliding frosted pill with specular highlight */}
      <motion.div
        layoutId={layoutId}
        className="absolute inset-0 rounded-xl pointer-events-none z-0 overflow-hidden"
        style={{
          background:
            'linear-gradient(180deg, rgba(21, 88, 201, 0.22) 0%, rgba(21, 88, 201, 0.10) 100%)',
          border: '1px solid var(--border-brand)',
          boxShadow:
            '0 2px 14px rgba(21, 88, 201, 0.20), inset 0 1px 0 rgba(255, 255, 255, 0.22)',
        }}
        transition={{
          type: 'spring',
          stiffness: 450,
          damping: 34,
        }}
      >
        {/* Specular light streak */}
        <div
          className="absolute inset-x-2 top-0 h-[1px]"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.4) 50%, transparent 100%)',
          }}
          aria-hidden="true"
        />
      </motion.div>

      {/* Acid Lime active dot */}
      {showDot && (
        <motion.span
          layoutId={`${layoutId}-dot`}
          className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full pointer-events-none z-10"
          style={{
            background: 'var(--lime)',
            boxShadow: '0 0 10px var(--lime)',
          }}
          transition={{
            type: 'spring',
            stiffness: 450,
            damping: 34,
          }}
          aria-hidden="true"
        />
      )}
    </>
  );
};
