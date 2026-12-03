import React, { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { Compass, Heart, LayoutDashboard, PlusCircle, User, X } from 'lucide-react';
import { NAV_ITEMS } from './Sidebar';
import { useSwapShelf } from '../../hooks/useSwapShelf';

interface MobileNavProps {
  drawerOpen: boolean;
  onCloseDrawer: () => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({ drawerOpen, onCloseDrawer }) => {
  const { favoriteIds } = useSwapShelf();

  useEffect(() => {
    if (!drawerOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseDrawer();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [drawerOpen, onCloseDrawer]);

  const bottomLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex flex-col items-center gap-0.5 px-2.5 py-1 transition-colors ${
      isActive
        ? 'text-light-primary dark:text-dark-primary'
        : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
    }`;

  return (
    <>
      {/* Fixed Mobile Bottom Navigation */}
      <nav
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-t border-light-outline-variant/70 dark:border-dark-outline-variant px-2 py-1.5 flex items-center justify-around"
        aria-label="Mobile quick navigation"
      >
        <NavLink to="/" end className={bottomLinkClass}>
          <LayoutDashboard className="w-5 h-5" aria-hidden="true" />
          <span className="font-label text-label-sm">Home</span>
        </NavLink>
        <NavLink to="/explore" className={bottomLinkClass}>
          <Compass className="w-5 h-5" aria-hidden="true" />
          <span className="font-label text-label-sm">Explore</span>
        </NavLink>
        <NavLink
          to="/add-book"
          className="flex flex-col items-center gap-0.5 px-2.5 py-1 text-light-secondary dark:text-dark-secondary"
        >
          <PlusCircle className="w-5 h-5" aria-hidden="true" />
          <span className="font-label text-label-sm">Sell</span>
        </NavLink>
        <NavLink to="/favorites" className={bottomLinkClass}>
          <Heart className="w-5 h-5" aria-hidden="true" />
          <span className="font-label text-label-sm">Saved</span>
        </NavLink>
        <NavLink to="/profile" className={bottomLinkClass}>
          <User className="w-5 h-5" aria-hidden="true" />
          <span className="font-label text-label-sm">Profile</span>
        </NavLink>
      </nav>

      {/* Slide-over Navigation Drawer */}
      {drawerOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 flex bg-light-on-surface/40 dark:bg-black/60 backdrop-blur-[2px]"
          onClick={onCloseDrawer}
        >
          <aside
            className="w-72 h-full bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border-r border-light-outline-variant dark:border-dark-outline-variant shadow-xl p-gutter-lg flex flex-col overflow-y-auto"
            aria-label="Mobile navigation drawer"
            onClick={(e) => e.stopPropagation()}
          >
            <header className="flex items-center justify-between mb-gutter-lg">
              <span className="font-headline text-headline-sm text-light-primary dark:text-dark-primary">
                SwapShelf
              </span>
              <button
                type="button"
                onClick={onCloseDrawer}
                aria-label="Close navigation"
                className="w-8 h-8 rounded-full text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </header>

            <nav className="flex flex-col gap-gutter-xs">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isFav = item.to === '/favorites';
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={onCloseDrawer}
                    className={({ isActive }) =>
                      isActive
                        ? 'flex items-center justify-between px-3 py-2.5 rounded-DEFAULT bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary font-label text-label-lg'
                        : 'flex items-center justify-between px-3 py-2.5 rounded-DEFAULT text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high font-label text-label-lg'
                    }
                  >
                    <span className="flex items-center gap-gutter-sm">
                      <Icon className="w-[18px] h-[18px]" aria-hidden="true" />
                      <span>{item.label}</span>
                    </span>
                    {isFav && (
                      <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-sm tabular-nums">
                        {favoriteIds.length}
                      </span>
                    )}
                  </NavLink>
                );
              })}
            </nav>
          </aside>
        </div>
      )}
    </>
  );
};
