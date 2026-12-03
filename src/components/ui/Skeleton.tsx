import React from 'react';

export const BookCardSkeleton: React.FC = () => {
  return (
    <div
      className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-lg border border-light-outline-variant/60 dark:border-dark-outline-variant p-gutter-md animate-pulse flex flex-col gap-gutter-sm"
      aria-hidden="true"
    >
      <div className="aspect-[3/4] max-h-52 w-full rounded-md bg-light-surface-container-high dark:bg-dark-surface-container-high" />
      <div className="h-3 w-24 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high" />
      <div className="h-5 w-3/4 rounded-md bg-light-surface-container-high dark:bg-dark-surface-container-high" />
      <div className="h-4 w-1/2 rounded-md bg-light-surface-container dark:bg-dark-surface-container" />
      <div className="h-6 w-20 rounded-md bg-light-surface-container-high dark:bg-dark-surface-container-high mt-2" />
    </div>
  );
};
