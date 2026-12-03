import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';

export const NotFound: React.FC = () => {
  return (
    <div className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant/60 dark:border-dark-outline-variant p-10 text-center max-w-md mx-auto my-10 shadow-sm">
      <span className="w-14 h-14 rounded-full bg-accent-soft text-light-secondary flex items-center justify-center mx-auto mb-4">
        <BookOpen className="w-7 h-7" aria-hidden="true" />
      </span>
      <h1 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
        Page Not Found
      </h1>
      <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-2 mb-6">
        The shelf or listing you are looking for could not be found.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-gutter-sm">
        <Link
          to="/"
          className="px-5 py-2.5 rounded-DEFAULT bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md"
        >
          Go to Dashboard
        </Link>
        <Link
          to="/explore"
          className="px-5 py-2.5 rounded-DEFAULT border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-md"
        >
          Explore Books
        </Link>
      </div>
    </div>
  );
};
