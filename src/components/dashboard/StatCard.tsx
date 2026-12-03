import React from 'react';
import { LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

interface StatCardProps {
  label: string;
  value: number;
  icon: LucideIcon;
  iconWrapperClass: string;
  metaText?: string;
  metaBadgeClass?: string;
  linkTo?: string;
  linkLabel?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  icon: Icon,
  iconWrapperClass,
  metaText,
  metaBadgeClass,
  linkTo,
  linkLabel,
}) => {
  return (
    <article className="h-full bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-lg p-gutter-lg border border-light-outline-variant/60 dark:border-dark-outline-variant shadow-sm flex flex-col justify-between gap-gutter-sm">
      <header className="flex items-center justify-between gap-gutter-sm">
        <h2 className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {label}
        </h2>
        <span className={`w-9 h-9 rounded-md flex items-center justify-center shrink-0 ${iconWrapperClass}`}>
          <Icon className="w-[18px] h-[18px]" aria-hidden="true" />
        </span>
      </header>
      <div className="flex items-center justify-between gap-gutter-sm">
        <p className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
          {value}
        </p>
        {metaText && (
          <span
            className={`font-label text-label-sm tabular-nums ${
              metaBadgeClass ?? 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
            }`}
          >
            {metaText}
          </span>
        )}
        {linkTo && linkLabel && (
          <Link
            to={linkTo}
            className="font-label text-label-sm text-light-primary dark:text-dark-primary hover:underline whitespace-nowrap"
          >
            {linkLabel}
          </Link>
        )}
      </div>
    </article>
  );
};
