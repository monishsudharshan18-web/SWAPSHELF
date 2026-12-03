import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  BadgeCheck,
  BookOpen,
  Copy,
  Heart,
  Mail,
  MapPin,
  X,
} from 'lucide-react';
import { useSwapShelf } from '../hooks/useSwapShelf';
import { BookCover } from '../components/common/BookCover';
import { StatusBadge } from '../components/common/StatusBadge';
import { Badge } from '../components/ui/Badge';
import { EmptyState } from '../components/common/EmptyState';
import {
  calculateDiscountPercent,
  createMailtoUrl,
  formatCurrency,
  formatShortDate,
} from '../utils/formatters';

export const BookDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { books, favoriteIds, toggleFavorite, recordBookView, showToast } = useSwapShelf();
  const [contactModalOpen, setContactModalOpen] = useState(false);

  const book = books.find((b) => b.id === id);

  useEffect(() => {
    if (book) {
      recordBookView(book.id);
    }
  }, [book?.id, recordBookView]);

  if (!book) {
    return (
      <EmptyState
        icon={BookOpen}
        title="Book listing not found"
        description="This listing may have been removed or the link is no longer active."
        actionLabel="Back to Explore"
        onAction={() => navigate('/explore')}
      />
    );
  }

  const isFavorite = favoriteIds.includes(book.id);
  const isAvailable = book.availability === 'Available';
  const discount = calculateDiscountPercent(book.price, book.originalPrice);
  const mailtoUrl = createMailtoUrl({
    email: book.sellerEmail,
    bookTitle: book.title,
    price: book.price,
    sellerName: book.sellerName,
    location: book.location,
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(book.sellerEmail);
      showToast(`Copied ${book.sellerEmail} to clipboard.`, 'info');
    } catch {
      showToast(`Seller email: ${book.sellerEmail}`, 'info');
    }
  };

  return (
    <div className="max-w-[1200px] mx-auto flex flex-col gap-gutter-xl">
      {/* Contextual status strip */}
      <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
        <Link
          to="/explore"
          className="inline-flex items-center gap-1.5 font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>All Campus Books</span>
        </Link>
        <StatusBadge status={book.availability} showDot />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Left: Large Book Cover */}
        <div className="lg:col-span-5 bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-xl p-gutter-md border border-light-outline-variant/60 dark:border-dark-outline-variant shadow-sm">
          <div className="aspect-[3/4] rounded-lg overflow-hidden bg-light-surface-container-low dark:bg-dark-surface-container">
            <BookCover
              src={book.imageUrl}
              alt={`${book.title} cover`}
              title={book.title}
              category={book.category}
            />
          </div>
        </div>

        {/* Right: Book Info & Seller Card */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-xl p-gutter-lg border border-light-outline-variant/60 dark:border-dark-outline-variant shadow-sm flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <Badge variant="accent">{book.category}</Badge>
              <Badge variant="neutral">{book.edition}</Badge>
              <StatusBadge status={book.availability} />
            </div>

            <div>
              <h1 className="font-headline text-display-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                {book.title}
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
                by {book.author}
              </p>
            </div>

            {/* Price & Savings */}
            <div className="flex flex-wrap items-center gap-gutter-md py-gutter-sm border-y border-light-surface-container dark:border-dark-outline-variant/50">
              <span className="font-headline text-display-lg-mobile text-light-primary dark:text-dark-primary tabular-nums">
                {formatCurrency(book.price)}
              </span>
              {book.originalPrice && book.originalPrice > book.price && (
                <span className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant line-through tabular-nums">
                  {formatCurrency(book.originalPrice)}
                </span>
              )}
              {discount && (
                <Badge variant="accent" className="tabular-nums">
                  Save {discount}%
                </Badge>
              )}
            </div>

            {/* Key Attributes */}
            <dl className="grid grid-cols-2 sm:grid-cols-3 gap-gutter-md">
              <div className="p-3 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container">
                <dt className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Condition
                </dt>
                <dd className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface mt-0.5">
                  {book.condition}
                </dd>
              </div>
              <div className="p-3 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container">
                <dt className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  ISBN
                </dt>
                <dd className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface mt-0.5 truncate">
                  {book.isbn || 'Not provided'}
                </dd>
              </div>
              <div className="p-3 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container col-span-2 sm:col-span-1">
                <dt className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Campus Location
                </dt>
                <dd className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface mt-0.5 flex items-center gap-1">
                  <MapPin className="w-4 h-4 shrink-0 text-light-primary dark:text-dark-primary" aria-hidden="true" />
                  <span className="truncate">{book.location}</span>
                </dd>
              </div>
            </dl>

            {/* Description */}
            <div>
              <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface mb-1.5">
                About this copy
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                {book.description}
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-2">
                Listed on {formatShortDate(book.createdAt)} · {book.college}
              </p>
            </div>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-gutter-sm pt-2">
              {isAvailable ? (
                <a
                  href={mailtoUrl}
                  onClick={() => setContactModalOpen(true)}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded-DEFAULT bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary shadow-sm hover:bg-light-primary-container transition-colors font-label text-label-lg whitespace-nowrap"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Contact Seller</span>
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  title={`Unavailable (${book.availability})`}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded-DEFAULT bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-label-lg cursor-not-allowed opacity-70 whitespace-nowrap"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Unavailable ({book.availability})</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => toggleFavorite(book.id)}
                className="inline-flex items-center justify-center gap-gutter-sm px-5 py-3 rounded-DEFAULT border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high transition-colors font-label text-label-lg cursor-pointer whitespace-nowrap"
              >
                <Heart
                  className={`w-4 h-4 ${isFavorite ? 'text-light-secondary dark:text-dark-secondary' : ''}`}
                  fill={isFavorite ? 'currentColor' : 'none'}
                  aria-hidden="true"
                />
                <span>{isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}</span>
              </button>
            </div>

            {!isAvailable && (
              <p className="font-body text-body-sm text-warning">
                Contact actions are disabled because this listing is currently marked as{' '}
                <strong>{book.availability}</strong>.
              </p>
            )}
          </div>

          {/* Seller Profile Card */}
          <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-xl p-gutter-lg border border-light-outline-variant/60 dark:border-dark-outline-variant shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-md">
              <div className="w-14 h-14 rounded-full bg-light-primary/10 dark:bg-dark-primary-container text-light-primary dark:text-dark-primary flex items-center justify-center font-headline text-headline-sm shrink-0">
                {book.sellerName
                  .split(' ')
                  .map((p) => p[0])
                  .join('')
                  .slice(0, 2)}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-gutter-xs">
                  <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                    {book.sellerName}
                  </h2>
                  <BadgeCheck className="w-4 h-4 text-success shrink-0" aria-label="Verified student" />
                  <Badge variant={book.sellerRole === 'Admin' ? 'accent' : 'neutral'}>
                    {book.sellerRole ?? 'User'}
                  </Badge>
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {book.college} · {book.sellerEmail}
                </p>
                <p className="font-label text-label-sm text-light-primary dark:text-dark-primary mt-0.5">
                  Preferred meetup: {book.location}
                </p>
              </div>
            </div>

            {book.isUserListing ? (
              <Link
                to="/profile"
                className="px-4 py-2 rounded-DEFAULT border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-label text-label-md hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high text-center whitespace-nowrap"
              >
                View My Profile
              </Link>
            ) : (
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-DEFAULT border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-label text-label-md hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high cursor-pointer whitespace-nowrap"
              >
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copy Email</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Email Draft Helper Modal */}
      {contactModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-light-on-surface/40 dark:bg-black/60 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="email-draft-title"
          onClick={() => setContactModalOpen(false)}
        >
          <div
            className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant/70 dark:border-dark-outline-variant shadow-xl p-gutter-lg max-w-md w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <header className="flex items-start justify-between gap-gutter-md mb-gutter-md">
              <div>
                <h2 id="email-draft-title" className="font-headline text-headline-sm">
                  Email Draft Ready
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
                  To: {book.sellerName} ({book.sellerEmail})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setContactModalOpen(false)}
                aria-label="Close"
                className="w-8 h-8 rounded-full hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </header>

            <div className="rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container p-gutter-md font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant space-y-2 mb-gutter-md">
              <p>
                <strong>Subject:</strong> SwapShelf Inquiry: {book.title}
              </p>
              <p>
                Hi {book.sellerName}, I saw your listing for "{book.title}" (
                {formatCurrency(book.price)}) on SwapShelf. Is it still available for pickup or
                exchange at {book.location}?
              </p>
            </div>

            <footer className="flex items-center justify-end gap-gutter-sm">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="px-4 py-2 rounded-DEFAULT border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-md cursor-pointer"
              >
                Copy Email
              </button>
              <a
                href={mailtoUrl}
                onClick={() => setContactModalOpen(false)}
                className="px-4 py-2 rounded-DEFAULT bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md"
              >
                Open Mail App
              </a>
            </footer>
          </div>
        </div>
      )}
    </div>
  );
};
