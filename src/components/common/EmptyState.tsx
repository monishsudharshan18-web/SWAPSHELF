import React from 'react';
import { LucideIcon } from 'lucide-react';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction,
}) => {
  return (
    <div className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant/60 dark:border-dark-outline-variant p-8 sm:p-12 text-center max-w-md mx-auto my-6 shadow-sm">
      <span className="w-14 h-14 rounded-full bg-accent-soft dark:bg-dark-secondary-container/30 text-light-secondary dark:text-dark-secondary flex items-center justify-center mx-auto mb-4">
        <Icon className="w-7 h-7" aria-hidden="true" />
      </span>
      <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
        {title}
      </h2>
      <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1.5 mb-5">
        {description}
      </p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="inline-flex items-center justify-center px-5 py-2.5 rounded-DEFAULT bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
};
