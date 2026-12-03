import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Edit3, Package, PlusCircle, Trash2 } from 'lucide-react';
import { useSwapShelf } from '../hooks/useSwapShelf';
import { AvailabilityStatus } from '../types';
import { BookCover } from '../components/common/BookCover';
import { ConfirmModal } from '../components/common/ConfirmModal';
import { EmptyState } from '../components/common/EmptyState';
import { formatCurrency, formatShortDate } from '../utils/formatters';

export const MyListings: React.FC = () => {
  const { books, updateBookStatus, deleteBook } = useSwapShelf();
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const navigate = useNavigate();

  const myBooks = useMemo(() => books.filter((b) => b.isUserListing), [books]);
  const targetBook = myBooks.find((b) => b.id === deleteTargetId);

  return (
    <div className="max-w-[1200px] mx-auto flex flex-col gap-gutter-lg">
      <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
          You have {myBooks.length} {myBooks.length === 1 ? 'listing' : 'listings'} on campus
        </p>
        <Link
          to="/add-book"
          className="inline-flex items-center gap-gutter-xs px-4 py-2 rounded-DEFAULT bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors"
        >
          <PlusCircle className="w-4 h-4" aria-hidden="true" />
          <span>New Listing</span>
        </Link>
      </div>

      {myBooks.length === 0 ? (
        <EmptyState
          icon={Package}
          title="No active listings yet"
          description="List a textbook from your shelf so fellow students on campus can discover or swap with you."
          actionLabel="Add Your First Book"
          onAction={() => navigate('/add-book')}
        />
      ) : (
        <div className="flex flex-col gap-gutter-md">
          {myBooks.map((book) => (
            <article
              key={book.id}
              className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-xl p-gutter-md lg:p-gutter-lg border border-light-outline-variant/60 dark:border-dark-outline-variant shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-gutter-md"
            >
              <div className="flex items-center gap-gutter-md min-w-0">
                <Link
                  to={`/books/${book.id}`}
                  className="w-16 h-22 rounded-sm overflow-hidden shrink-0 bg-light-surface-container-low dark:bg-dark-surface-container block"
                >
                  <BookCover
                    src={book.imageUrl}
                    alt={`${book.title} cover`}
                    title={book.title}
                    category={book.category}
                  />
                </Link>
                <div className="min-w-0">
                  <Link to={`/books/${book.id}`} className="hover:underline">
                    <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface truncate">
                      {book.title}
                    </h2>
                  </Link>
                  <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
                    Listed {formatShortDate(book.createdAt)} · Condition: {book.condition}
                  </p>
                  <p className="font-headline text-headline-sm text-light-primary dark:text-dark-primary tabular-nums mt-1">
                    {formatCurrency(book.price)}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-sm shrink-0">
                <select
                  value={book.availability}
                  onChange={(e) => updateBookStatus(book.id, e.target.value as AvailabilityStatus)}
                  aria-label={`Change availability for ${book.title}`}
                  className="rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-3.5 py-1.5 font-label text-label-md text-light-on-surface dark:text-dark-on-surface focus:border-light-primary focus:outline-none"
                >
                  <option value="Available">Available</option>
                  <option value="Reserved">Reserved</option>
                  <option value="Exchanged">Exchanged</option>
                  <option value="Sold">Sold</option>
                </select>

                <Link
                  to={`/edit-book/${book.id}`}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-DEFAULT border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-md text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high"
                >
                  <Edit3 className="w-4 h-4" aria-hidden="true" />
                  <span>Edit</span>
                </Link>

                <button
                  type="button"
                  onClick={() => setDeleteTargetId(book.id)}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-DEFAULT border border-light-error/40 dark:border-dark-error/40 text-light-error dark:text-dark-error hover:bg-light-error-container dark:hover:bg-dark-error-container/30 font-label text-label-md cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                  <span>Delete</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      <ConfirmModal
        isOpen={Boolean(deleteTargetId)}
        title="Delete this listing?"
        description={
          targetBook
            ? `"${targetBook.title}" will be permanently removed from the campus marketplace.`
            : 'This book listing will be permanently removed from the campus marketplace.'
        }
        confirmLabel="Delete Listing"
        cancelLabel="Keep Listing"
        variant="danger"
        onCancel={() => setDeleteTargetId(null)}
        onConfirm={() => {
          if (deleteTargetId) {
            deleteBook(deleteTargetId);
            setDeleteTargetId(null);
          }
        }}
      />
    </div>
  );
};
