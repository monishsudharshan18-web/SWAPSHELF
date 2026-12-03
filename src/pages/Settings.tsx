import React, { useEffect, useState } from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import { useSwapShelf } from '../hooks/useSwapShelf';
import { CAMPUS_LOCATIONS } from '../utils/seedData';
import { storageService } from '../services/storageService';
import { ConfirmModal } from '../components/common/ConfirmModal';

import { UserRole } from '../types';

export const Settings: React.FC = () => {
  const { profile, updateProfile, settings, updateSettings, resetDemoData, books } =
    useSwapShelf();

  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [role, setRole] = useState<UserRole>(profile.role);
  const [department, setDepartment] = useState(profile.department);
  const [defaultMeetupSpot, setDefaultMeetupSpot] = useState(settings.defaultMeetupSpot);
  const [showDepartmentOnListings, setShowDepartmentOnListings] = useState(
    settings.showDepartmentOnListings
  );
  const [compactDensity, setCompactDensity] = useState(settings.compactDensity);
  const [theme, setTheme] = useState<'light' | 'dark'>(settings.theme);
  const [notifyExchangeRequests, setNotifyExchangeRequests] = useState(
    settings.notifyExchangeRequests
  );
  const [notifyPriceDrops, setNotifyPriceDrops] = useState(settings.notifyPriceDrops);
  const [savedBanner, setSavedBanner] = useState(false);
  const [resetModalOpen, setResetModalOpen] = useState(false);

  useEffect(() => {
    setName(profile.name);
    setEmail(profile.email);
    setRole(profile.role);
    setDepartment(profile.department);
    setDefaultMeetupSpot(settings.defaultMeetupSpot);
    setShowDepartmentOnListings(settings.showDepartmentOnListings);
    setCompactDensity(settings.compactDensity);
    setTheme(settings.theme);
    setNotifyExchangeRequests(settings.notifyExchangeRequests);
    setNotifyPriceDrops(settings.notifyPriceDrops);
  }, [profile, settings]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      ...profile,
      name: name.trim() || profile.name,
      email: email.trim() || profile.email,
      role,
      department: department.trim() || profile.department,
    });
    updateSettings({
      defaultMeetupSpot,
      showDepartmentOnListings,
      compactDensity,
      theme,
      notifyExchangeRequests,
      notifyPriceDrops,
    });
    setSavedBanner(true);
  };

  const storageKb = (storageService.getStorageFootprintBytes() / 1024).toFixed(1);

  const inputClass =
    'rounded-DEFAULT border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container px-3.5 py-2 font-body text-body-md text-light-on-surface dark:text-dark-on-surface focus:border-light-primary focus:outline-none';

  return (
    <form onSubmit={handleSave} className="max-w-[960px] mx-auto flex flex-col gap-gutter-lg">
      <div className="flex items-center justify-between gap-gutter-md">
        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Manage your profile defaults, marketplace appearance, and local storage data.
        </p>
        <button
          type="submit"
          className="px-5 py-2 rounded-DEFAULT bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          Save Preferences
        </button>
      </div>

      {savedBanner && (
        <div
          role="status"
          className="rounded-lg bg-success-container text-on-success-container p-gutter-md flex items-center gap-gutter-sm"
        >
          <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span className="font-label text-label-md">
            Your SwapShelf preferences have been saved.
          </span>
        </div>
      )}

      {/* Profile Preferences */}
      <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-xl p-gutter-lg border border-light-outline-variant/60 dark:border-dark-outline-variant shadow-sm flex flex-col gap-gutter-md">
        <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
          Profile Preferences
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md">Full Name</span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={inputClass}
            />
          </label>
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md">University Email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass}
            />
          </label>
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md">Department</span>
            <input
              type="text"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className={inputClass}
            />
          </label>
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md">Account Role</span>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as UserRole)}
              className={inputClass}
            >
              <option value="Admin">Admin</option>
              <option value="User">User</option>
            </select>
          </label>
          <label className="flex flex-col gap-gutter-xs sm:col-span-2">
            <span className="font-label text-label-md">Default Meetup Spot</span>
            <select
              value={defaultMeetupSpot}
              onChange={(e) => setDefaultMeetupSpot(e.target.value)}
              className={inputClass}
            >
              {CAMPUS_LOCATIONS.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </label>
        </div>
      </section>

      {/* Appearance */}
      <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-xl p-gutter-lg border border-light-outline-variant/60 dark:border-dark-outline-variant shadow-sm flex flex-col gap-gutter-md">
        <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
          Appearance &amp; Display
        </h2>
        <div className="flex flex-col gap-gutter-sm">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm p-3 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container">
            <div>
              <span className="font-label text-label-lg block">Color Theme</span>
              <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Switch between Warm Paper Light and Forest Slate Dark modes
              </span>
            </div>
            <div className="inline-flex rounded-DEFAULT border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-high p-1">
              <button
                type="button"
                onClick={() => {
                  setTheme('light');
                  updateSettings({ ...settings, theme: 'light' });
                }}
                className={`px-3 py-1 rounded-sm font-label text-label-md cursor-pointer ${
                  theme === 'light'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                }`}
              >
                Light
              </button>
              <button
                type="button"
                onClick={() => {
                  setTheme('dark');
                  updateSettings({ ...settings, theme: 'dark' });
                }}
                className={`px-3 py-1 rounded-sm font-label text-label-md cursor-pointer ${
                  theme === 'dark'
                    ? 'bg-dark-primary text-dark-on-primary'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                }`}
              >
                Dark
              </button>
            </div>
          </div>

          <label className="flex items-center justify-between p-3 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container cursor-pointer">
            <div>
              <span className="font-label text-label-lg block">
                Show Campus Location on List View
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Display preferred campus meetup spot directly on book list cards
              </span>
            </div>
            <input
              type="checkbox"
              checked={showDepartmentOnListings}
              onChange={(e) => setShowDepartmentOnListings(e.target.checked)}
              className="w-5 h-5 rounded text-light-primary focus:ring-light-primary"
            />
          </label>

          <label className="flex items-center justify-between p-3 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container cursor-pointer">
            <div>
              <span className="font-label text-label-lg block">
                Compact Marketplace Density
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Show 4 book cards per row on wide desktop screens
              </span>
            </div>
            <input
              type="checkbox"
              checked={compactDensity}
              onChange={(e) => setCompactDensity(e.target.checked)}
              className="w-5 h-5 rounded text-light-primary focus:ring-light-primary"
            />
          </label>
        </div>
      </section>

      {/* Notification Preferences */}
      <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-xl p-gutter-lg border border-light-outline-variant/60 dark:border-dark-outline-variant shadow-sm flex flex-col gap-gutter-md">
        <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
          Notification Preferences
        </h2>
        <div className="flex flex-col gap-gutter-sm">
          <label className="flex items-center justify-between p-3 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container cursor-pointer">
            <div>
              <span className="font-label text-label-lg block">
                Exchange Requests &amp; Messages
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Alerts when a student sends an inquiry about your listed textbook
              </span>
            </div>
            <input
              type="checkbox"
              checked={notifyExchangeRequests}
              onChange={(e) => setNotifyExchangeRequests(e.target.checked)}
              className="w-5 h-5 rounded text-light-primary focus:ring-light-primary"
            />
          </label>

          <label className="flex items-center justify-between p-3 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container cursor-pointer">
            <div>
              <span className="font-label text-label-lg block">Saved Book Price Drops</span>
              <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Highlight when a book in your Favorites is reduced in price
              </span>
            </div>
            <input
              type="checkbox"
              checked={notifyPriceDrops}
              onChange={(e) => setNotifyPriceDrops(e.target.checked)}
              className="w-5 h-5 rounded text-light-primary focus:ring-light-primary"
            />
          </label>
        </div>
      </section>

      {/* Application Information & Demo Data Reset */}
      <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-xl p-gutter-lg border border-light-outline-variant/60 dark:border-dark-outline-variant shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
        <div>
          <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
            Application &amp; Local Data
          </h2>
          <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1 tabular-nums">
            SwapShelf Campus Book Exchange · {books.length} books stored locally ({storageKb} KB in
            localStorage)
          </p>
        </div>
        <button
          type="button"
          onClick={() => setResetModalOpen(true)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-DEFAULT border border-light-error/40 dark:border-dark-error/40 text-light-error dark:text-dark-error hover:bg-light-error-container dark:hover:bg-dark-error-container/30 font-label text-label-md cursor-pointer whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>Reset Demo Data</span>
        </button>
      </section>

      <ConfirmModal
        isOpen={resetModalOpen}
        title="Reset demo marketplace data?"
        description="This will restore all 14 sample books, favorites, profile details, and settings to their original defaults. Any custom listings you created will be cleared."
        confirmLabel="Reset Data"
        cancelLabel="Cancel"
        variant="danger"
        onCancel={() => setResetModalOpen(false)}
        onConfirm={() => {
          resetDemoData();
          setSavedBanner(false);
          setResetModalOpen(false);
        }}
      />
    </form>
  );
};
