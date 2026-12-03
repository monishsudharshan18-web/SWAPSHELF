import React from 'react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { useSwapShelf } from '../../hooks/useSwapShelf';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useSwapShelf();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-20 lg:bottom-6 right-4 lg:right-6 z-50 flex flex-col gap-2 max-w-sm w-[calc(100%-2rem)] sm:w-auto"
    >
      {toasts.map((toast) => {
        const Icon =
          toast.type === 'error'
            ? AlertCircle
            : toast.type === 'info'
            ? Info
            : CheckCircle2;
        const styleClass =
          toast.type === 'error'
            ? 'bg-light-error text-light-on-error'
            : toast.type === 'info'
            ? 'bg-light-inverse-surface text-light-inverse-on-surface'
            : 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary';

        return (
          <div
            key={toast.id}
            className={`px-4 py-3 rounded-lg shadow-xl flex items-center justify-between gap-gutter-sm ${styleClass}`}
          >
            <div className="flex items-center gap-gutter-sm">
              <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span className="font-label text-label-md">{toast.text}</span>
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="p-1 rounded-full hover:bg-white/15 cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
