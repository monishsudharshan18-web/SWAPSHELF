import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Edit3, Mail, ShieldCheck, User } from 'lucide-react';
import { useSwapShelf } from '../hooks/useSwapShelf';
import { BookCover } from '../components/common/BookCover';
import { StatusBadge } from '../components/common/StatusBadge';
import { Badge } from '../components/ui/Badge';
import { ProfileEditModal } from '../components/profile/ProfileEditModal';
import { formatCurrency } from '../utils/formatters';

export const Profile: React.FC = () => {
  const { books, profile, updateProfile } = useSwapShelf();
  const [editOpen, setEditOpen] = useState(false);

  const myListings = useMemo(() => books.filter((b) => b.isUserListing), [books]);
  const activeListings = useMemo(
    () => myListings.filter((b) => b.availability === 'Available' || b.availability === 'Reserved'),
    [myListings]
  );
  const completedListings = useMemo(
    () => myListings.filter((b) => b.availability === 'Exchanged' || b.availability === 'Sold'),
    [myListings]
  );

  return (
    <div className="max-w-[1200px] mx-auto flex flex-col gap-gutter-xl">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
        <div className="flex items-center gap-gutter-md font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
          <span>Total Listings: {myListings.length}</span>
          <span aria-hidden="true">·</span>
          <span>Exchanged / Sold: {completedListings.length}</span>
        </div>
        <button
          type="button"
          onClick={() => setEditOpen(true)}
          className="inline-flex items-center gap-gutter-xs px-4 py-2 rounded-DEFAULT bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors cursor-pointer"
        >
          <Edit3 className="w-4 h-4" aria-hidden="true" />
          <span>Edit Profile</span>
        </button>
      </div>

      {/* Profile Hero Card */}
      <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-xl p-gutter-lg lg:p-gutter-xl border border-light-outline-variant/60 dark:border-dark-outline-variant shadow-sm flex flex-col md:flex-row items-start md:items-center gap-gutter-lg">
        {profile.avatarUrl ? (
          <img
            src={profile.avatarUrl}
            alt={profile.name}
            referrerPolicy="no-referrer"
            className="w-24 h-24 rounded-full object-cover border-2 border-light-primary/30 shrink-0"
          />
        ) : (
          <div className="w-24 h-24 rounded-full bg-light-primary/10 text-light-primary flex items-center justify-center shrink-0">
            <User className="w-10 h-10" aria-hidden="true" />
          </div>
        )}

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
              {profile.name}
            </h2>
            <Badge variant={profile.role === 'Admin' ? 'accent' : 'info'}>
              {profile.role === 'Admin' && (
                <ShieldCheck className="w-3.5 h-3.5 mr-1" aria-hidden="true" />
              )}
              {profile.role}
            </Badge>
            <Badge variant="success">Verified Student</Badge>
          </div>
          <p className="font-title text-title-md text-light-primary dark:text-dark-primary mt-1">
            {profile.college} · {profile.department}
          </p>
          <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant flex flex-wrap items-center gap-2 mt-0.5">
            <span>{profile.yearOfStudy}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              {profile.email}
            </span>
          </p>
          <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface mt-gutter-sm max-w-prose text-pretty">
            {profile.bio}
          </p>
        </div>
      </section>

      {/* Listed & Exchanged Books */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl">
        <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-xl p-gutter-lg border border-light-outline-variant/60 dark:border-dark-outline-variant shadow-sm">
          <h3 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface mb-gutter-md tabular-nums">
            Currently Listed Books ({activeListings.length})
          </h3>
          {activeListings.length === 0 ? (
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              No active listings right now.{' '}
              <Link to="/add-book" className="text-light-primary dark:text-dark-primary underline">
                Add a book
              </Link>
              .
            </p>
          ) : (
            <div className="flex flex-col gap-gutter-md">
              {activeListings.map((book) => (
                <Link
                  key={book.id}
                  to={`/books/${book.id}`}
                  className="flex items-center gap-gutter-md p-2 rounded-lg hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high transition-colors"
                >
                  <div className="w-14 h-20 rounded-sm overflow-hidden shrink-0 bg-light-surface-container-low dark:bg-dark-surface-container">
                    <BookCover src={book.imageUrl} alt={book.title} title={book.title} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface truncate">
                      {book.title}
                    </h4>
                    <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                      {book.condition} · {formatCurrency(book.price)}
                    </p>
                  </div>
                  <StatusBadge status={book.availability} />
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-xl p-gutter-lg border border-light-outline-variant/60 dark:border-dark-outline-variant shadow-sm">
          <h3 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface mb-gutter-md tabular-nums">
            Exchanged &amp; Sold Books ({completedListings.length})
          </h3>
          {completedListings.length === 0 ? (
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Books marked as Exchanged or Sold will appear here.
            </p>
          ) : (
            <div className="flex flex-col gap-gutter-md">
              {completedListings.map((book) => (
                <Link
                  key={book.id}
                  to={`/books/${book.id}`}
                  className="flex items-center gap-gutter-md p-2 rounded-lg hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high transition-colors"
                >
                  <div className="w-14 h-20 rounded-sm overflow-hidden shrink-0 bg-light-surface-container-low dark:bg-dark-surface-container">
                    <BookCover src={book.imageUrl} alt={book.title} title={book.title} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface truncate">
                      {book.title}
                    </h4>
                    <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                      {book.exchangeNote || formatCurrency(book.price)}
                    </p>
                  </div>
                  <StatusBadge status={book.availability} />
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <ProfileEditModal
        isOpen={editOpen}
        profile={profile}
        onSave={updateProfile}
        onClose={() => setEditOpen(false)}
      />
    </div>
  );
};
