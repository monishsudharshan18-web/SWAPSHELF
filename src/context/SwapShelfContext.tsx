import React, { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { bookService } from '../services/bookService';
import {
  AvailabilityStatus,
  Book,
  BookFormValues,
  NotificationItem,
  StudentProfile,
  ToastMessage,
  UserSettings,
} from '../types';

export interface SwapShelfContextValue {
  books: Book[];
  favoriteIds: string[];
  recentlyViewedIds: string[];
  profile: StudentProfile;
  settings: UserSettings;
  notifications: NotificationItem[];
  toasts: ToastMessage[];
  createBook: (values: BookFormValues) => Book;
  updateBook: (id: string, values: BookFormValues) => void;
  updateBookStatus: (id: string, status: AvailabilityStatus) => void;
  deleteBook: (id: string) => void;
  toggleFavorite: (id: string) => void;
  recordBookView: (id: string) => void;
  updateProfile: (next: StudentProfile) => void;
  updateSettings: (next: UserSettings) => void;
  markAllNotificationsRead: () => void;
  markNotificationRead: (id: string) => void;
  resetDemoData: () => void;
  showToast: (text: string, type?: ToastMessage['type']) => void;
  dismissToast: (id: string) => void;
}

export const SwapShelfContext = createContext<SwapShelfContextValue | null>(null);

export const SwapShelfProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [books, setBooks] = useState<Book[]>(() => bookService.loadBooks());
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => bookService.loadFavorites());
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>(() =>
    bookService.loadRecentlyViewed()
  );
  const [profile, setProfile] = useState<StudentProfile>(() => bookService.loadProfile());
  const [settings, setSettings] = useState<UserSettings>(() => bookService.loadSettings());
  const [notifications, setNotifications] = useState<NotificationItem[]>(() =>
    bookService.loadNotifications()
  );
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    const root = document.documentElement;
    if (settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [settings.theme]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (text: string, type: ToastMessage['type'] = 'success') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev, { id, type, text }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 3600);
    },
    [dismissToast]
  );

  const createBook = useCallback(
    (values: BookFormValues) => {
      const { book, books: updated } = bookService.createBook(values, books);
      setBooks(updated);
      showToast(`"${book.title}" published to ${book.college} marketplace!`, 'success');
      return book;
    },
    [books, showToast]
  );

  const updateBook = useCallback(
    (id: string, values: BookFormValues) => {
      const updated = bookService.updateBook(id, values, books);
      setBooks(updated);
      showToast(`Listing "${values.title}" updated.`, 'success');
    },
    [books, showToast]
  );

  const updateBookStatus = useCallback(
    (id: string, status: AvailabilityStatus) => {
      const target = books.find((b) => b.id === id);
      const updated = bookService.updateAvailability(id, status, books);
      setBooks(updated);
      if (target) {
        showToast(`"${target.title}" marked as ${status}.`, 'info');
      }
    },
    [books, showToast]
  );

  const deleteBook = useCallback(
    (id: string) => {
      const target = books.find((b) => b.id === id);
      const updated = bookService.deleteBook(id, books);
      setBooks(updated);
      setFavoriteIds((prev) => {
        const nextFavs = prev.filter((fid) => fid !== id);
        bookService.saveFavorites(nextFavs);
        return nextFavs;
      });
      setRecentlyViewedIds((prev) => {
        const nextRecent = prev.filter((rid) => rid !== id);
        bookService.saveRecentlyViewed(nextRecent);
        return nextRecent;
      });
      if (target) {
        showToast(`Deleted "${target.title}".`, 'info');
      }
    },
    [books, showToast]
  );

  const toggleFavorite = useCallback(
    (id: string) => {
      const book = books.find((b) => b.id === id);
      setFavoriteIds((prev) => {
        const exists = prev.includes(id);
        const next = exists ? prev.filter((item) => item !== id) : [id, ...prev];
        bookService.saveFavorites(next);
        if (book) {
          showToast(
            exists ? `Removed "${book.title}" from Favorites.` : `Saved "${book.title}" to Favorites.`,
            exists ? 'info' : 'success'
          );
        }
        return next;
      });
    },
    [books, showToast]
  );

  const recordBookView = useCallback((id: string) => {
    setRecentlyViewedIds((prev) => {
      const next = [id, ...prev.filter((item) => item !== id)].slice(0, 6);
      bookService.saveRecentlyViewed(next);
      return next;
    });
  }, []);

  const updateProfile = useCallback(
    (next: StudentProfile) => {
      setProfile(next);
      bookService.saveProfile(next);
      showToast('Student profile updated.', 'success');
    },
    [showToast]
  );

  const updateSettings = useCallback(
    (next: UserSettings) => {
      setSettings(next);
      bookService.saveSettings(next);
      showToast('Your SwapShelf preferences have been saved.', 'success');
    },
    [showToast]
  );

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => {
      const next = prev.map((item) => ({ ...item, read: true }));
      bookService.saveNotifications(next);
      return next;
    });
  }, []);

  const markNotificationRead = useCallback((id: string) => {
    setNotifications((prev) => {
      const next = prev.map((item) => (item.id === id ? { ...item, read: true } : item));
      bookService.saveNotifications(next);
      return next;
    });
  }, []);

  const resetDemoData = useCallback(() => {
    const fresh = bookService.resetAllDemoData();
    setBooks(fresh.books);
    setFavoriteIds(fresh.favoriteIds);
    setRecentlyViewedIds(fresh.recentlyViewedIds);
    setProfile(fresh.profile);
    setSettings(fresh.settings);
    setNotifications(fresh.notifications);
    showToast('Demo marketplace data has been restored.', 'success');
  }, [showToast]);

  const value = useMemo<SwapShelfContextValue>(
    () => ({
      books,
      favoriteIds,
      recentlyViewedIds,
      profile,
      settings,
      notifications,
      toasts,
      createBook,
      updateBook,
      updateBookStatus,
      deleteBook,
      toggleFavorite,
      recordBookView,
      updateProfile,
      updateSettings,
      markAllNotificationsRead,
      markNotificationRead,
      resetDemoData,
      showToast,
      dismissToast,
    }),
    [
      books,
      favoriteIds,
      recentlyViewedIds,
      profile,
      settings,
      notifications,
      toasts,
      createBook,
      updateBook,
      updateBookStatus,
      deleteBook,
      toggleFavorite,
      recordBookView,
      updateProfile,
      updateSettings,
      markAllNotificationsRead,
      markNotificationRead,
      resetDemoData,
      showToast,
      dismissToast,
    ]
  );

  return <SwapShelfContext.Provider value={value}>{children}</SwapShelfContext.Provider>;
};
