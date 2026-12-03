import {
  AvailabilityStatus,
  Book,
  BookFormValues,
  NotificationItem,
  StudentProfile,
  UserSettings,
} from '../types';
import { generateBookId } from '../utils/formatters';
import {
  INITIAL_BOOKS,
  INITIAL_FAVORITE_IDS,
  INITIAL_NOTIFICATIONS,
  INITIAL_PROFILE,
  INITIAL_RECENTLY_VIEWED_IDS,
  INITIAL_SETTINGS,
  STITCH_IMAGES,
} from '../utils/seedData';
import { STORAGE_KEYS, storageService } from './storageService';

export const bookService = {
  loadBooks(): Book[] {
    const stored = storageService.get<Book[] | null>(STORAGE_KEYS.BOOKS, null);
    if (stored && Array.isArray(stored) && stored.length > 0) {
      return stored;
    }
    storageService.set(STORAGE_KEYS.BOOKS, INITIAL_BOOKS);
    return INITIAL_BOOKS;
  },

  saveBooks(books: Book[]): void {
    storageService.set(STORAGE_KEYS.BOOKS, books);
  },

  createBook(values: BookFormValues, existingBooks: Book[]): { book: Book; books: Book[] } {
    const newBook: Book = {
      id: generateBookId(values.title),
      title: values.title.trim(),
      author: values.author.trim(),
      category: values.category,
      edition: values.edition.trim(),
      isbn: values.isbn?.trim() || undefined,
      description: values.description.trim(),
      price: Number(values.price),
      originalPrice:
        values.originalPrice !== undefined && values.originalPrice > 0
          ? Number(values.originalPrice)
          : undefined,
      condition: values.condition,
      imageUrl: values.imageUrl.trim() || STITCH_IMAGES.bookCleanCode,
      sellerName: values.sellerName.trim(),
      sellerEmail: values.sellerEmail.trim(),
      sellerRole:
        values.sellerEmail.trim().toLowerCase() === INITIAL_PROFILE.email.toLowerCase()
          ? 'Admin'
          : 'User',
      college: values.college.trim(),
      location: values.location.trim(),
      availability: 'Available',
      createdAt: new Date().toISOString(),
      isUserListing: true,
      exchangeNote: 'Listed for exchange or sale',
      popularity: 75,
    };

    const updated = [newBook, ...existingBooks];
    this.saveBooks(updated);
    return { book: newBook, books: updated };
  },

  updateBook(id: string, values: BookFormValues, existingBooks: Book[]): Book[] {
    const updated = existingBooks.map((book) =>
      book.id === id
        ? {
            ...book,
            title: values.title.trim(),
            author: values.author.trim(),
            category: values.category,
            edition: values.edition.trim(),
            isbn: values.isbn?.trim() || undefined,
            description: values.description.trim(),
            price: Number(values.price),
            originalPrice:
              values.originalPrice !== undefined && values.originalPrice > 0
                ? Number(values.originalPrice)
                : undefined,
            condition: values.condition,
            imageUrl: values.imageUrl.trim() || book.imageUrl,
            sellerName: values.sellerName.trim(),
            sellerEmail: values.sellerEmail.trim(),
            sellerRole:
              values.sellerEmail.trim().toLowerCase() === INITIAL_PROFILE.email.toLowerCase()
                ? ('Admin' as const)
                : ('User' as const),
            college: values.college.trim(),
            location: values.location.trim(),
          }
        : book
    );
    this.saveBooks(updated);
    return updated;
  },

  updateAvailability(id: string, availability: AvailabilityStatus, existingBooks: Book[]): Book[] {
    const noteMap: Record<AvailabilityStatus, string> = {
      Available: 'Open to exchange or sale',
      Reserved: 'Reserved for campus meetup',
      Exchanged: 'Exchanged on campus',
      Sold: 'Marked as sold',
    };

    const updated = existingBooks.map((book) =>
      book.id === id
        ? {
            ...book,
            availability,
            exchangeNote: noteMap[availability],
          }
        : book
    );
    this.saveBooks(updated);
    return updated;
  },

  deleteBook(id: string, existingBooks: Book[]): Book[] {
    const updated = existingBooks.filter((book) => book.id !== id);
    this.saveBooks(updated);
    return updated;
  },

  loadFavorites(): string[] {
    return storageService.get<string[]>(STORAGE_KEYS.FAVORITES, INITIAL_FAVORITE_IDS);
  },

  saveFavorites(ids: string[]): void {
    storageService.set(STORAGE_KEYS.FAVORITES, ids);
  },

  loadRecentlyViewed(): string[] {
    return storageService.get<string[]>(
      STORAGE_KEYS.RECENTLY_VIEWED,
      INITIAL_RECENTLY_VIEWED_IDS
    );
  },

  saveRecentlyViewed(ids: string[]): void {
    storageService.set(STORAGE_KEYS.RECENTLY_VIEWED, ids);
  },

  loadProfile(): StudentProfile {
    const stored = storageService.get<Partial<StudentProfile>>(
      STORAGE_KEYS.PROFILE,
      INITIAL_PROFILE
    );
    return {
      ...INITIAL_PROFILE,
      ...stored,
      role: stored.role ?? INITIAL_PROFILE.role,
    };
  },

  saveProfile(profile: StudentProfile): void {
    storageService.set(STORAGE_KEYS.PROFILE, profile);
  },

  loadSettings(): UserSettings {
    return storageService.get<UserSettings>(STORAGE_KEYS.SETTINGS, INITIAL_SETTINGS);
  },

  saveSettings(settings: UserSettings): void {
    storageService.set(STORAGE_KEYS.SETTINGS, settings);
  },

  loadNotifications(): NotificationItem[] {
    return storageService.get<NotificationItem[]>(
      STORAGE_KEYS.NOTIFICATIONS,
      INITIAL_NOTIFICATIONS
    );
  },

  saveNotifications(items: NotificationItem[]): void {
    storageService.set(STORAGE_KEYS.NOTIFICATIONS, items);
  },

  resetAllDemoData() {
    storageService.clearAllSwapShelfData();
    storageService.set(STORAGE_KEYS.BOOKS, INITIAL_BOOKS);
    storageService.set(STORAGE_KEYS.FAVORITES, INITIAL_FAVORITE_IDS);
    storageService.set(STORAGE_KEYS.RECENTLY_VIEWED, INITIAL_RECENTLY_VIEWED_IDS);
    storageService.set(STORAGE_KEYS.PROFILE, INITIAL_PROFILE);
    storageService.set(STORAGE_KEYS.SETTINGS, INITIAL_SETTINGS);
    storageService.set(STORAGE_KEYS.NOTIFICATIONS, INITIAL_NOTIFICATIONS);
    return {
      books: INITIAL_BOOKS,
      favoriteIds: INITIAL_FAVORITE_IDS,
      recentlyViewedIds: INITIAL_RECENTLY_VIEWED_IDS,
      profile: INITIAL_PROFILE,
      settings: INITIAL_SETTINGS,
      notifications: INITIAL_NOTIFICATIONS,
    };
  },
};
