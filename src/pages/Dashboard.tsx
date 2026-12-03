import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookmarkCheck,
  CheckCircle2,
  Leaf,
  Library,
  Repeat,
} from 'lucide-react';
import { useSwapShelf } from '../hooks/useSwapShelf';
import { StatCard } from '../components/dashboard/StatCard';
import { CategoryGrid } from '../components/dashboard/CategoryGrid';
import { BookCard } from '../components/books/BookCard';
import { BookCover } from '../components/common/BookCover';
import { StatusBadge } from '../components/common/StatusBadge';
import { formatCurrency } from '../utils/formatters';

export const Dashboard: React.FC = () => {
  const { books, favoriteIds, recentlyViewedIds, profile } = useSwapShelf();

  const stats = useMemo(() => {
    const total = books.length;
    const available = books.filter((b) => b.availability === 'Available').length;
    const reserved = books.filter((b) => b.availability === 'Reserved').length;
    const exchanged = books.filter(
      (b) => b.availability === 'Exchanged' || b.availability === 'Sold'
    ).length;
    return { total, available, reserved, exchanged };
  }, [books]);

  const recentlyAdded = useMemo(() => {
    return [...books]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 4);
  }, [books]);

  const recommendedBooks = useMemo(() => {
    return [...books]
      .filter((b) => b.availability === 'Available')
      .sort((a, b) => b.popularity - a.popularity)
      .slice(0, 2);
  }, [books]);

  const recentlyViewed = useMemo(() => {
    return recentlyViewedIds
      .map((id) => books.find((b) => b.id === id))
      .filter((b): b is NonNullable<typeof b> => Boolean(b))
      .slice(0, 3);
  }, [books, recentlyViewedIds]);

  const firstName = profile.name.split(' ')[0] || profile.name;

  return (
    <div className="flex flex-col gap-gutter-xl">
      {/* Welcome Banner */}
      <section className="rounded-xl bg-light-primary dark:bg-dark-primary-container text-light-on-primary dark:text-dark-on-primary-container p-gutter-lg lg:p-gutter-xl flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg shadow-sm">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-primary-container dark:bg-black/25 text-light-on-primary-container font-label text-label-sm mb-gutter-sm">
            <Leaf className="w-3.5 h-3.5" aria-hidden="true" />
            Campus Textbook Exchange
          </span>
          <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-balance">
            Welcome back, {firstName}! Find your next great read.
          </h1>
          <p className="font-body text-body-md text-light-on-primary-container/90 mt-gutter-sm text-pretty">
            Your Next Favorite Book Is Already on Campus. Browse {stats.available} available student
            listings or list textbooks from your shelf.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-sm shrink-0">
          <Link
            to="/explore"
            className="px-5 py-2.5 rounded-DEFAULT bg-light-secondary text-light-on-secondary font-label text-label-lg hover:opacity-95 transition-opacity shadow-sm whitespace-nowrap"
          >
            Browse Marketplace
          </Link>
          <Link
            to="/add-book"
            className="px-5 py-2.5 rounded-DEFAULT bg-light-primary-container dark:bg-black/25 text-light-on-primary font-label text-label-lg border border-light-on-primary/20 hover:bg-white/10 transition-colors whitespace-nowrap"
          >
            List a Book
          </Link>
        </div>
      </section>

      {/* 4 KPI Stat Cards */}
      <section
        aria-label="Marketplace statistics"
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md items-stretch"
      >
        <StatCard
          label="Total Books Listed"
          value={stats.total}
          icon={Library}
          iconWrapperClass="bg-light-surface-container-low dark:bg-dark-surface-container-high text-light-primary dark:text-dark-primary"
          metaText={`${favoriteIds.length} saved`}
          linkTo="/favorites"
          linkLabel="View saved"
        />
        <StatCard
          label="Available Books"
          value={stats.available}
          icon={CheckCircle2}
          iconWrapperClass="bg-success-container text-on-success-container"
          metaText="Ready for pickup"
        />
        <StatCard
          label="Reserved Books"
          value={stats.reserved}
          icon={BookmarkCheck}
          iconWrapperClass="bg-warning-container text-on-warning-container"
          metaText="Pending meetup"
          metaBadgeClass="text-on-warning-container bg-warning-container px-2.5 py-0.5 rounded-full"
        />
        <StatCard
          label="Exchanged Books"
          value={stats.exchanged}
          icon={Repeat}
          iconWrapperClass="bg-accent-soft text-light-secondary dark:bg-dark-secondary-container/40 dark:text-dark-secondary"
          metaText="Completed swaps"
          linkTo="/exchanges"
          linkLabel="View swaps"
        />
      </section>

      {/* Popular Categories */}
      <section>
        <div className="flex items-center justify-between mb-gutter-md">
          <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
            Popular Categories
          </h2>
          <Link
            to="/explore"
            className="font-label text-label-md text-light-primary dark:text-dark-primary hover:underline inline-flex items-center gap-1"
          >
            <span>All subjects</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
        <CategoryGrid books={books} />
      </section>

      {/* Recently Added Books */}
      <section>
        <div className="flex items-center justify-between mb-gutter-md">
          <div>
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              Recently Added Books
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Freshly listed by students across {profile.college}
            </p>
          </div>
          <Link
            to="/explore"
            className="font-label text-label-md text-light-primary dark:text-dark-primary hover:underline inline-flex items-center gap-1 shrink-0"
          >
            <span>Explore all</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-lg items-stretch">
          {recentlyAdded.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>

      {/* Recommended + Recently Viewed Split */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-xl items-start">
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-gutter-md">
            <div>
              <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                Recommended for You
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Matched to {profile.department}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            {recommendedBooks.map((book) => (
              <Link
                key={book.id}
                to={`/books/${book.id}`}
                className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-lg p-gutter-md border border-light-outline-variant/60 dark:border-dark-outline-variant shadow-sm hover:shadow-md transition-shadow duration-150 flex gap-gutter-md items-center"
              >
                <div className="w-20 h-28 rounded-sm overflow-hidden shrink-0 bg-light-surface-container-low dark:bg-dark-surface-container">
                  <BookCover
                    src={book.imageUrl}
                    alt={book.title}
                    title={book.title}
                    category={book.category}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="font-label text-label-sm text-light-secondary dark:text-dark-secondary">
                    {book.category}
                  </span>
                  <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface mt-0.5 line-clamp-1">
                    {book.title}
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant line-clamp-1">
                    {book.author} · {book.edition}
                  </p>
                  <div className="flex items-center justify-between mt-2 gap-2">
                    <span className="font-headline text-headline-sm text-light-primary dark:text-dark-primary tabular-nums">
                      {formatCurrency(book.price)}
                    </span>
                    <StatusBadge status={book.availability} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Recently Viewed */}
        <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-lg p-gutter-lg border border-light-outline-variant/60 dark:border-dark-outline-variant shadow-sm">
          <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface mb-gutter-md">
            Recently Viewed
          </h2>
          {recentlyViewed.length === 0 ? (
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Books you inspect will appear here for quick access.
            </p>
          ) : (
            <div className="flex flex-col divide-y divide-light-surface-container dark:divide-dark-outline-variant/50">
              {recentlyViewed.map((book) => (
                <Link
                  key={book.id}
                  to={`/books/${book.id}`}
                  className="flex items-center gap-gutter-sm group py-2.5 first:pt-0 last:pb-0"
                >
                  <div className="w-12 h-16 rounded-sm overflow-hidden shrink-0 bg-light-surface-container-low dark:bg-dark-surface-container">
                    <BookCover src={book.imageUrl} alt={book.title} title={book.title} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface group-hover:text-light-primary dark:group-hover:text-dark-primary line-clamp-1">
                      {book.title}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant line-clamp-1">
                      {book.author}
                    </p>
                  </div>
                  <span className="font-label text-label-lg text-light-primary dark:text-dark-primary tabular-nums shrink-0">
                    ${book.price}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
