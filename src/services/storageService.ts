const STORAGE_PREFIX = 'swapshelf_v2_';

export const STORAGE_KEYS = {
  BOOKS: `${STORAGE_PREFIX}books`,
  FAVORITES: `${STORAGE_PREFIX}favorites`,
  RECENTLY_VIEWED: `${STORAGE_PREFIX}recently_viewed`,
  PROFILE: `${STORAGE_PREFIX}profile`,
  SETTINGS: `${STORAGE_PREFIX}settings`,
  NOTIFICATIONS: `${STORAGE_PREFIX}notifications`,
} as const;

export const storageService = {
  get<T>(key: string, fallback: T): T {
    try {
      const raw = window.localStorage.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw) as T;
    } catch (error) {
      console.error(`Failed to read localStorage key "${key}":`, error);
      return fallback;
    }
  },

  set<T>(key: string, value: T): void {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Failed to write localStorage key "${key}":`, error);
    }
  },

  remove(key: string): void {
    try {
      window.localStorage.removeItem(key);
    } catch (error) {
      console.error(`Failed to remove localStorage key "${key}":`, error);
    }
  },

  clearAllSwapShelfData(): void {
    Object.values(STORAGE_KEYS).forEach((key) => {
      this.remove(key);
    });
  },

  getStorageFootprintBytes(): number {
    try {
      let total = 0;
      Object.values(STORAGE_KEYS).forEach((key) => {
        const val = window.localStorage.getItem(key);
        if (val) total += val.length * 2;
      });
      return total;
    } catch {
      return 0;
    }
  },
};
