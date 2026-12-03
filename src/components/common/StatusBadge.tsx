import React from 'react';
import { AvailabilityStatus } from '../../types';

interface StatusBadgeProps {
  status: AvailabilityStatus;
  showDot?: boolean;
  className?: string;
}

const STATUS_STYLES: Record<AvailabilityStatus, { bg: string; dot: string }> = {
  Available: {
    bg: 'bg-success-container text-on-success-container',
    dot: 'bg-success',
  },
  Reserved: {
    bg: 'bg-warning-container text-on-warning-container',
    dot: 'bg-warning',
  },
  Exchanged: {
    bg: 'bg-info-container text-on-info-container',
    dot: 'bg-info',
  },
  Sold: {
    bg: 'bg-light-surface-container-highest dark:bg-dark-surface-container-highest text-light-on-surface-variant dark:text-dark-on-surface-variant',
    dot: 'bg-light-outline dark:bg-dark-outline',
  },
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  showDot = false,
  className = '',
}) => {
  const styles = STATUS_STYLES[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-label text-label-sm shadow-sm whitespace-nowrap shrink-0 ${styles.bg} ${className}`}
    >
      {showDot && <span className={`w-1.5 h-1.5 rounded-full ${styles.dot}`} aria-hidden="true" />}
      {status}
    </span>
  );
};
