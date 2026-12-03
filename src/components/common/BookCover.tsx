import React, { useEffect, useState } from 'react';
import { BookOpen } from 'lucide-react';

interface BookCoverProps {
  src: string;
  alt: string;
  title?: string;
  category?: string;
  className?: string;
}

export const BookCover: React.FC<BookCoverProps> = ({
  src,
  alt,
  title,
  category,
  className = 'w-full h-full object-cover',
}) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (!src || hasError) {
    return (
      <div
        className="w-full h-full bg-gradient-to-br from-light-primary/10 via-light-surface-container-low to-accent-soft dark:from-dark-primary-container dark:via-dark-surface-container dark:to-dark-surface-container-high flex flex-col items-center justify-center p-4 text-center select-none"
        role="img"
        aria-label={alt}
      >
        <div className="w-11 h-11 rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-high border border-light-outline-variant/60 dark:border-dark-outline-variant flex items-center justify-center text-light-primary dark:text-dark-primary mb-2 shadow-sm">
          <BookOpen className="w-5 h-5" aria-hidden="true" />
        </div>
        {category && (
          <span className="font-label text-label-sm text-light-secondary dark:text-dark-secondary uppercase tracking-wide line-clamp-1">
            {category}
          </span>
        )}
        {title && (
          <span className="font-headline text-label-md text-light-on-surface dark:text-dark-on-surface mt-1 line-clamp-2">
            {title}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
