import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, MapPin } from 'lucide-react';
import { Book } from '../../types';
import { BookCover } from '../common/BookCover';
import { StatusBadge } from '../common/StatusBadge';
import { formatCurrency } from '../../utils/formatters';
import { useSwapShelf } from '../../hooks/useSwapShelf';

interface BookCardProps {
  book: Book;
  viewMode?: 'grid' | 'list';
}

export const BookCard: React.FC<BookCardProps> = ({ book, viewMode = 'grid' }) => {
  const { favoriteIds, toggleFavorite, settings } = useSwapShelf();
  const isFavorite = favoriteIds.includes(book.id);

  if (viewMode === 'list') {
    return (
      <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-lg border border-light-outline-variant/60 dark:border-dark-outline-variant shadow-sm hover:shadow-md transition-shadow duration-150 overflow-hidden flex flex-col sm:flex-row">
        <div className="relative aspect-[3/4] max-h-56 sm:max-h-none sm:w-44 sm:shrink-0 bg-light-surface-container-low dark:bg-dark-surface-container overflow-hidden">
          <BookCover
            src={book.imageUrl}
            alt={`${book.title} cover`}
            title={book.title}
            category={book.category}
          />
          <div className="absolute top-3 left-3">
            <StatusBadge status={book.availability} />
          </div>
          <button
            type="button"
            onClick={() => toggleFavorite(book.id)}
            aria-label={isFavorite ? `Remove ${book.title} from favorites` : `Save ${book.title} to favorites`}
            className={`absolute top-3 right-3 w-8 h-8 rounded-full bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-lowest/90 flex items-center justify-center transition-colors duration-150 cursor-pointer ${
              isFavorite
                ? 'text-light-secondary dark:text-dark-secondary'
                : 'text-light-on-surface dark:text-dark-on-surface hover:text-light-secondary'
            }`}
          >
            <Heart className="w-4 h-4" fill={isFavorite ? 'currentColor' : 'none'} aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 flex flex-col justify-between">
          <div className="p-gutter-md flex flex-col gap-gutter-xs flex-1">
            <span className="font-label text-label-sm text-light-secondary dark:text-dark-secondary uppercase tracking-wide">
              {book.category}
            </span>
            <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface line-clamp-1">
              {book.title}
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {book.author} · {book.condition}
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant line-clamp-2 mt-1">
              {book.description}
            </p>
            <div className="flex items-center gap-gutter-sm mt-auto pt-2">
              <span className="font-headline text-headline-sm text-light-primary dark:text-dark-primary tabular-nums">
                {formatCurrency(book.price)}
              </span>
              {book.originalPrice && book.originalPrice > book.price && (
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant line-through tabular-nums">
                  {formatCurrency(book.originalPrice)}
                </span>
              )}
            </div>
          </div>

          <footer className="px-gutter-md pb-gutter-md pt-gutter-sm border-t border-light-surface-container dark:border-dark-outline-variant/50 flex flex-wrap items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              <span>
                by {book.sellerName}
                {book.sellerRole ? ` · ${book.sellerRole}` : ''}
              </span>
              {settings.showDepartmentOnListings && (
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  {book.location}
                </span>
              )}
            </div>
            <Link
              to={`/books/${book.id}`}
              className="px-3.5 py-1.5 rounded-DEFAULT bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors whitespace-nowrap"
            >
              View Details
            </Link>
          </footer>
        </div>
      </article>
    );
  }

  return (
    <article className="h-full bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-lg border border-light-outline-variant/60 dark:border-dark-outline-variant shadow-sm hover:shadow-md transition-shadow duration-150 overflow-hidden flex flex-col">
      <div className="relative aspect-[3/4] max-h-56 bg-light-surface-container-low dark:bg-dark-surface-container overflow-hidden">
        <Link to={`/books/${book.id}`} className="block w-full h-full">
          <BookCover
            src={book.imageUrl}
            alt={`${book.title} cover`}
            title={book.title}
            category={book.category}
          />
        </Link>
        <div className="absolute top-3 left-3">
          <StatusBadge status={book.availability} />
        </div>
        <button
          type="button"
          onClick={() => toggleFavorite(book.id)}
          aria-label={isFavorite ? `Remove ${book.title} from favorites` : `Save ${book.title} to favorites`}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-lowest/90 flex items-center justify-center transition-colors duration-150 cursor-pointer ${
            isFavorite
              ? 'text-light-secondary dark:text-dark-secondary'
              : 'text-light-on-surface dark:text-dark-on-surface hover:text-light-secondary'
          }`}
        >
          <Heart className="w-4 h-4" fill={isFavorite ? 'currentColor' : 'none'} aria-hidden="true" />
        </button>
      </div>

      <div className="p-gutter-md flex flex-col gap-gutter-xs flex-1">
        <span className="font-label text-label-sm text-light-secondary dark:text-dark-secondary uppercase tracking-wide">
          {book.category}
        </span>
        <Link to={`/books/${book.id}`} className="hover:underline">
          <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface line-clamp-1">
            {book.title}
          </h3>
        </Link>
        <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant line-clamp-1">
          {book.author} · {book.condition}
        </p>
        <div className="flex items-center gap-gutter-sm mt-auto pt-2">
          <span className="font-headline text-headline-sm text-light-primary dark:text-dark-primary tabular-nums">
            {formatCurrency(book.price)}
          </span>
          {book.originalPrice && book.originalPrice > book.price && (
            <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant line-through tabular-nums">
              {formatCurrency(book.originalPrice)}
            </span>
          )}
        </div>
      </div>

      <footer className="px-gutter-md pb-gutter-md pt-gutter-sm border-t border-light-surface-container dark:border-dark-outline-variant/50 flex items-center justify-between gap-gutter-sm">
        <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
          by {book.sellerName}
          {book.sellerRole ? ` · ${book.sellerRole}` : ''}
        </span>
        <Link
          to={`/books/${book.id}`}
          className="px-3 py-1.5 rounded-DEFAULT bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors whitespace-nowrap shrink-0"
        >
          View Details
        </Link>
      </footer>
    </article>
  );
};
