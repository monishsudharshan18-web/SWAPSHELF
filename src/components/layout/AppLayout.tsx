import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { TopHeader } from './TopHeader';
import { MobileNav } from './MobileNav';
import { ToastContainer } from '../common/ToastContainer';

interface AppLayoutProps {
  children: React.ReactNode;
}

export const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0 pb-20 lg:pb-0">
        <TopHeader onOpenMobileMenu={() => setDrawerOpen(true)} />
        <main className="flex-1 px-gutter-md lg:px-gutter-xl py-gutter-lg max-w-[1360px] w-full mx-auto">
          {children}
        </main>
      </div>

      <MobileNav drawerOpen={drawerOpen} onCloseDrawer={() => setDrawerOpen(false)} />
      <ToastContainer />
    </div>
  );
};
