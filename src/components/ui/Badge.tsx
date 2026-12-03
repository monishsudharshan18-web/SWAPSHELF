import React from 'react';

type BadgeVariant = 'neutral' | 'accent' | 'success' | 'warning' | 'info' | 'error';

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

const BADGE_CLASSES: Record<BadgeVariant, string> = {
  neutral:
    'bg-light-surface-container-low dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant',
  accent:
    'bg-accent-soft text-light-secondary dark:bg-dark-secondary-container/40 dark:text-dark-secondary',
  success: 'bg-success-container text-on-success-container',
  warning: 'bg-warning-container text-on-warning-container',
  info: 'bg-info-container text-on-info-container',
  error: 'bg-light-error-container text-light-on-error-container',
};

export const Badge: React.FC<BadgeProps> = ({
  variant = 'neutral',
  children,
  className = '',
}) => {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap shrink-0 ${BADGE_CLASSES[variant]} ${className}`}
    >
      {children}
    </span>
  );
};
