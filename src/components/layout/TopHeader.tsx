import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Bell, Menu, PlusCircle, Search, User } from 'lucide-react';
import { useSwapShelf } from '../../hooks/useSwapShelf';

interface TopHeaderProps {
  onOpenMobileMenu: () => void;
}

const PAGE_TITLES: Record<string, string> = {
  '/explore': 'Explore Campus Books',
  '/add-book': 'Add Book Listing',
  '/my-listings': 'My Listings',
  '/favorites': 'Saved Favorites',
  '/exchanges': 'My Exchanges',
  '/profile': 'Student Profile',
  '/settings': 'Settings',
};

export const TopHeader: React.FC<TopHeaderProps> = ({ onOpenMobileMenu }) => {
  const { profile, notifications, markAllNotificationsRead, markNotificationRead } =
    useSwapShelf();
  const [searchTerm, setSearchTerm] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const location = useLocation();

  const unreadCount = notifications.filter((n) => !n.read).length;
  const isDashboard = location.pathname === '/';
  const isBookDetails = location.pathname.startsWith('/books/');
  const isEditBook = location.pathname.startsWith('/edit-book/');

  const pageTitle = isEditBook
    ? 'Edit Book Listing'
    : PAGE_TITLES[location.pathname] ?? 'SwapShelf';

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchTerm.trim();
    navigate(trimmed ? `/explore?q=${encodeURIComponent(trimmed)}` : '/explore');
  };

  return (
    <header className="sticky top-0 z-30 bg-light-surface/95 dark:bg-dark-surface/95 backdrop-blur-sm border-b border-light-outline-variant/60 dark:border-dark-outline-variant px-gutter-md lg:px-gutter-xl py-3.5 flex items-center justify-between gap-gutter-md">
      <div className="flex items-center gap-gutter-sm min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="lg:hidden w-10 h-10 rounded-DEFAULT border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low flex items-center justify-center text-light-on-surface dark:text-dark-on-surface cursor-pointer shrink-0"
        >
          <Menu className="w-5 h-5" aria-hidden="true" />
        </button>

        {isBookDetails ? (
          <Link
            to="/explore"
            className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Explore</span>
          </Link>
        ) : isDashboard ? (
          <span className="lg:hidden font-headline text-headline-sm text-light-primary dark:text-dark-primary truncate">
            SwapShelf
          </span>
        ) : (
          <h1 className="font-headline text-headline-sm lg:text-headline-md text-light-on-surface dark:text-dark-on-surface truncate">
            {pageTitle}
          </h1>
        )}
      </div>

      {isDashboard && (
        <form
          onSubmit={handleSearchSubmit}
          className="hidden sm:flex flex-1 max-w-md relative items-center"
        >
          <span
            aria-hidden="true"
            className="absolute left-3.5 text-light-on-surface-variant dark:text-dark-on-surface-variant pointer-events-none flex items-center"
          >
            <Search className="w-4 h-4" />
          </span>
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search textbooks, authors, or subjects..."
            aria-label="Search textbooks, authors, or subjects"
            className="w-full rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low pl-10 pr-4 py-2 font-body text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
          />
        </form>
      )}

      <div className="flex items-center gap-gutter-sm ml-auto shrink-0">
        {!isBookDetails && location.pathname !== '/add-book' && !isEditBook && (
          <Link
            to="/add-book"
            className="hidden sm:inline-flex items-center justify-center gap-gutter-xs px-4 py-2 rounded-DEFAULT bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary shadow-sm hover:bg-light-primary-container transition-colors duration-150 font-label text-label-md whitespace-nowrap"
          >
            <PlusCircle className="w-4 h-4" aria-hidden="true" />
            <span>List a Book</span>
          </Link>
        )}

        {/* Notification Dropdown */}
        <div className="relative" ref={notifRef}>
          <button
            type="button"
            onClick={() => setNotifOpen((prev) => !prev)}
            aria-label="Notifications"
            aria-expanded={notifOpen}
            className="relative w-10 h-10 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant/70 dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high flex items-center justify-center cursor-pointer"
          >
            <Bell className="w-[18px] h-[18px]" aria-hidden="true" />
            {unreadCount > 0 && (
              <span
                aria-label={`${unreadCount} unread notifications`}
                className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-accent ring-2 ring-light-surface-container-lowest dark:ring-dark-surface-container-low"
              />
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-2 w-80 rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant shadow-xl p-gutter-md z-40">
              <div className="flex items-center justify-between pb-gutter-sm border-b border-light-surface-container dark:border-dark-outline-variant/50">
                <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  Notifications
                </span>
                {unreadCount > 0 ? (
                  <button
                    type="button"
                    onClick={markAllNotificationsRead}
                    className="font-label text-label-sm text-light-secondary dark:text-dark-secondary hover:underline cursor-pointer"
                  >
                    Mark {unreadCount} read
                  </button>
                ) : (
                  <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    All caught up
                  </span>
                )}
              </div>
              <div className="divide-y divide-light-surface-container dark:divide-dark-outline-variant/50 mt-1">
                {notifications.map((item) => (
                  <Link
                    key={item.id}
                    to={item.linkTo}
                    onClick={() => {
                      markNotificationRead(item.id);
                      setNotifOpen(false);
                    }}
                    className={`block py-2.5 hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high rounded-sm px-1.5 transition-colors ${
                      item.read ? 'opacity-70' : ''
                    }`}
                  >
                    <p className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface">
                      {item.actor && <span className="font-semibold">{item.actor} </span>}
                      {item.message}{' '}
                      {item.highlight && <span className="font-semibold">{item.highlight}</span>}
                      {item.suffix}
                    </p>
                    <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
                      {item.timeAgo}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Profile Pill */}
        <Link
          to="/profile"
          className="flex items-center gap-gutter-sm pl-1 pr-2.5 py-1 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant/70 dark:border-dark-outline-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high transition-colors duration-150"
        >
          {profile.avatarUrl ? (
            <img
              src={profile.avatarUrl}
              alt={profile.name}
              referrerPolicy="no-referrer"
              className="w-8 h-8 rounded-full object-cover"
            />
          ) : (
            <span className="w-8 h-8 rounded-full bg-light-primary/10 text-light-primary flex items-center justify-center">
              <User className="w-4 h-4" aria-hidden="true" />
            </span>
          )}
          <div className="hidden md:flex items-center gap-1.5 whitespace-nowrap">
            <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
              {profile.name}
            </span>
            <span
              className={`px-2 py-0.5 rounded-full font-label text-label-sm ${
                profile.role === 'Admin'
                  ? 'bg-accent-soft text-light-secondary dark:bg-dark-secondary-container/40 dark:text-dark-secondary'
                  : 'bg-light-surface-container-low dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant'
              }`}
            >
              {profile.role}
            </span>
          </div>
        </Link>
      </div>
    </header>
  );
};
