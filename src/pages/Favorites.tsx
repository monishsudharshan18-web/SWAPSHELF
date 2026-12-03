import React, { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useSwapShelf } from '../hooks/useSwapShelf';
import { BookCover } from '../components/common/BookCover';
import { StatusBadge } from '../components/common/StatusBadge';
import { EmptyState } from '../components/common/EmptyState';
import { formatCurrency } from '../utils/formatters';

export const Favorites: React.FC = () => {
  const { books, favoriteIds, toggleFavorite } = useSwapShelf();
  const navigate = useNavigate();

  const favoriteBooks = useMemo(
    () =>
      favoriteIds
        .map((id) => books.find((b) => b.id === id))
        .filter((b): b is NonNullable<typeof b> => Boolean(b)),
    [books, favoriteIds]
  );

  return (
    <div className="max-w-[1280px] mx-auto flex flex-col gap-gutter-lg">
      <div className="flex items-center justify-between gap-gutter-sm">
        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
          {favoriteBooks.length} saved {favoriteBooks.length === 1 ? 'book' : 'books'}
        </p>
        <Link
          to="/explore"
          className="px-4 py-2 rounded-DEFAULT border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low font-label text-label-md text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high transition-colors"
        >
          Browse More
        </Link>
      </div>

      {favoriteBooks.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="No saved books yet"
          description="Save textbooks while browsing to compare prices and campus pickup locations."
          actionLabel="Explore Books"
          onAction={() => navigate('/explore')}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {favoriteBooks.map((book) => (
            <article
              key={book.id}
              className="h-full bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-lg border border-light-outline-variant/60 dark:border-dark-outline-variant shadow-sm overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[3/4] max-h-56 bg-light-surface-container-low dark:bg-dark-surface-container">
                <Link to={`/books/${book.id}`} className="block w-full h-full">
                  <BookCover
                    src={book.imageUrl}
                    alt={book.title}
                    title={book.title}
                    category={book.category}
                  />
                </Link>
                <div className="absolute top-3 left-3">
                  <StatusBadge status={book.availability} />
                </div>
              </div>

              <div className="p-gutter-md flex flex-col gap-1 flex-1">
                <span className="font-label text-label-sm text-light-secondary dark:text-dark-secondary uppercase tracking-wide">
                  {book.category}
                </span>
                <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface line-clamp-1">
                  {book.title}
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant line-clamp-1">
                  {book.author}
                </p>
                <p className="font-headline text-headline-sm text-light-primary dark:text-dark-primary tabular-nums mt-auto pt-2">
                  {formatCurrency(book.price)}
                </p>
              </div>

              <footer className="px-gutter-md pb-gutter-md pt-gutter-sm border-t border-light-surface-container dark:border-dark-outline-variant/50 flex items-center justify-between gap-gutter-xs">
                <button
                  type="button"
                  onClick={() => toggleFavorite(book.id)}
                  className="px-3 py-1.5 rounded-DEFAULT text-light-error dark:text-dark-error hover:bg-light-error-container dark:hover:bg-dark-error-container/30 font-label text-label-md cursor-pointer"
                >
                  Remove
                </button>
                <Link
                  to={`/books/${book.id}`}
                  className="px-3.5 py-1.5 rounded-DEFAULT bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors whitespace-nowrap"
                >
                  View Details
                </Link>
              </footer>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
