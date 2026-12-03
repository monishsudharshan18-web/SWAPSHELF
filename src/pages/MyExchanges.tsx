import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Repeat } from 'lucide-react';
import { useSwapShelf } from '../hooks/useSwapShelf';
import { AvailabilityStatus } from '../types';
import { BookCover } from '../components/common/BookCover';
import { StatusBadge } from '../components/common/StatusBadge';
import { EmptyState } from '../components/common/EmptyState';
import { formatCurrency } from '../utils/formatters';

type ExchangeTab = 'All' | AvailabilityStatus;

const TABS: ExchangeTab[] = ['All', 'Available', 'Reserved', 'Exchanged', 'Sold'];

export const MyExchanges: React.FC = () => {
  const { books, updateBookStatus } = useSwapShelf();
  const [activeTab, setActiveTab] = useState<ExchangeTab>('All');
  const navigate = useNavigate();

  const myExchangeBooks = useMemo(() => books.filter((b) => b.isUserListing), [books]);

  const visibleBooks = useMemo(() => {
    if (activeTab === 'All') return myExchangeBooks;
    return myExchangeBooks.filter((b) => b.availability === activeTab);
  }, [myExchangeBooks, activeTab]);

  return (
    <div className="max-w-[1280px] mx-auto flex flex-col gap-gutter-lg">
      {/* Status Filter Tabs */}
      <div className="flex flex-wrap items-center gap-gutter-sm" role="tablist" aria-label="Exchange status tabs">
        {TABS.map((tab) => {
          const count =
            tab === 'All'
              ? myExchangeBooks.length
              : myExchangeBooks.filter((b) => b.availability === tab).length;
          const isActive = activeTab === tab;

          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-full font-label text-label-md transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                isActive
                  ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                  : 'bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              {tab} ({count})
            </button>
          );
        })}
      </div>

      {visibleBooks.length === 0 ? (
        <EmptyState
          icon={Repeat}
          title={`No ${activeTab === 'All' ? '' : activeTab.toLowerCase() + ' '}exchanges`}
          description="Listings you create and manage appear here as they move from Available to Reserved, Exchanged, or Sold."
          actionLabel={activeTab === 'All' ? 'List a Book' : 'Show All Exchanges'}
          onAction={() => {
            if (activeTab === 'All') {
              navigate('/add-book');
            } else {
              setActiveTab('All');
            }
          }}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {visibleBooks.map((book) => (
            <article
              key={book.id}
              className="h-full bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-lg border border-light-outline-variant/60 dark:border-dark-outline-variant shadow-sm overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[3/4] max-h-52 bg-light-surface-container-low dark:bg-dark-surface-container">
                <Link to={`/books/${book.id}`} className="block w-full h-full">
                  <BookCover
                    src={book.imageUrl}
                    alt={book.title}
                    title={book.title}
                    category={book.category}
                  />
                </Link>
                <div className="absolute top-3 left-3">
                  <StatusBadge status={book.availability} showDot />
                </div>
              </div>

              <div className="p-gutter-md flex flex-col gap-1 flex-1">
                <Link to={`/books/${book.id}`} className="hover:underline">
                  <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface line-clamp-1">
                    {book.title}
                  </h2>
                </Link>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant line-clamp-1">
                  {book.exchangeNote || `Pickup: ${book.location}`}
                </p>
                <p className="font-headline text-headline-sm text-light-primary dark:text-dark-primary tabular-nums mt-auto pt-2">
                  {formatCurrency(book.price)}
                </p>
              </div>

              <footer className="px-gutter-md pb-gutter-md pt-gutter-sm border-t border-light-surface-container dark:border-dark-outline-variant/50 flex items-center justify-between gap-2">
                <label className="w-full flex items-center justify-between gap-2">
                  <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Status
                  </span>
                  <select
                    value={book.availability}
                    onChange={(e) =>
                      updateBookStatus(book.id, e.target.value as AvailabilityStatus)
                    }
                    aria-label={`Update status for ${book.title}`}
                    className="rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container px-3 py-1 font-label text-label-sm text-light-on-surface dark:text-dark-on-surface focus:border-light-primary focus:outline-none"
                  >
                    <option value="Available">Available</option>
                    <option value="Reserved">Reserved</option>
                    <option value="Exchanged">Exchanged</option>
                    <option value="Sold">Sold</option>
                  </select>
                </label>
              </footer>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
