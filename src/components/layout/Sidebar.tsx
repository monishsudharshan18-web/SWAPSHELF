import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Compass,
  Heart,
  LayoutDashboard,
  Package,
  PlusSquare,
  Repeat,
  Settings,
  User,
} from 'lucide-react';
import { useSwapShelf } from '../../hooks/useSwapShelf';

export const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true, section: 'main' as const },
  { to: '/explore', label: 'Explore Books', icon: Compass, end: false, section: 'main' as const },
  { to: '/add-book', label: 'Add a Book', icon: PlusSquare, end: false, section: 'main' as const },
  { to: '/my-listings', label: 'My Listings', icon: Package, end: false, section: 'main' as const },
  { to: '/favorites', label: 'Favorites', icon: Heart, end: false, section: 'main' as const },
  { to: '/exchanges', label: 'My Exchanges', icon: Repeat, end: false, section: 'main' as const },
  { to: '/profile', label: 'My Profile', icon: User, end: false, section: 'account' as const },
  { to: '/settings', label: 'Settings', icon: Settings, end: false, section: 'account' as const },
];

export const Sidebar: React.FC = () => {
  const { favoriteIds, profile } = useSwapShelf();
  const mainItems = NAV_ITEMS.filter((item) => item.section === 'main');
  const accountItems = NAV_ITEMS.filter((item) => item.section === 'account');

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    isActive
      ? 'flex items-center justify-between gap-gutter-sm px-3.5 py-2.5 rounded-DEFAULT bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-label text-label-lg shadow-sm transition-colors duration-150'
      : 'flex items-center justify-between gap-gutter-sm px-3.5 py-2.5 rounded-DEFAULT text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high hover:text-light-on-surface dark:hover:text-dark-on-surface font-label text-label-lg transition-colors duration-150';

  return (
    <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:shrink-0 min-h-screen bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-r border-light-outline-variant/60 dark:border-dark-outline-variant sticky top-0 h-screen overflow-y-auto">
      <div className="p-gutter-lg border-b border-light-surface-container dark:border-dark-outline-variant/50 flex items-center gap-gutter-sm">
        <Link to="/" className="flex items-center gap-gutter-sm group">
          <span className="w-10 h-10 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center shrink-0 shadow-sm">
            <svg
              className="w-6 h-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M2 6.5A2.5 2.5 0 0 1 4.5 4H11v14H4.5A2.5 2.5 0 0 0 2 20.5z" />
              <path d="M22 6.5A2.5 2.5 0 0 0 19.5 4H13v14h6.5a2.5 2.5 0 0 1 2.5 2.5z" />
              <path
                d="M16 10.5l2.2-2.2L16 6.1"
                className="text-light-secondary dark:text-dark-secondary"
                stroke="currentColor"
              />
              <path
                d="M8 13.5l-2.2 2.2L8 17.9"
                className="text-light-secondary dark:text-dark-secondary"
                stroke="currentColor"
              />
            </svg>
          </span>
          <div>
            <span className="font-headline text-headline-sm text-light-primary dark:text-dark-primary block leading-none">
              SwapShelf
            </span>
            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block mt-1">
              Campus Exchange
            </span>
          </div>
        </Link>
      </div>

      <nav className="flex-1 p-gutter-md flex flex-col gap-gutter-xs" aria-label="Main navigation">
        {mainItems.map((item) => {
          const Icon = item.icon;
          const isFavorites = item.to === '/favorites';
          return (
            <NavLink key={item.to} to={item.to} end={item.end} className={linkClass}>
              <span className="flex items-center gap-gutter-sm whitespace-nowrap">
                <Icon className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </span>
              {isFavorites && (
                <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-light-secondary text-light-on-secondary dark:bg-dark-secondary dark:text-dark-on-secondary font-label text-label-sm tabular-nums">
                  {favoriteIds.length}
                </span>
              )}
            </NavLink>
          );
        })}

        <div className="my-gutter-sm border-t border-light-surface-container dark:border-dark-outline-variant/50" />

        {accountItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink key={item.to} to={item.to} end={item.end} className={linkClass}>
              <span className="flex items-center gap-gutter-sm whitespace-nowrap">
                <Icon className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </span>
            </NavLink>
          );
        })}
      </nav>

      <div className="p-gutter-md m-gutter-md rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant/50 dark:border-dark-outline-variant">
        <p className="font-label text-label-md text-light-primary dark:text-dark-primary">
          {profile.college}
        </p>
        <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
          Your Next Favorite Book Is Already on Campus.
        </p>
      </div>
    </aside>
  );
};
