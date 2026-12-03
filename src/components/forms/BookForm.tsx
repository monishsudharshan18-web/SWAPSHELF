import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CloudUpload } from 'lucide-react';
import { BookFormValues } from '../../types';
import { bookFormSchema } from '../../utils/validation';
import { CAMPUS_LOCATIONS, CATEGORIES, STITCH_IMAGES } from '../../utils/seedData';
import { BookCover } from '../common/BookCover';
import { StatusBadge } from '../common/StatusBadge';
import { formatCurrency } from '../../utils/formatters';

interface BookFormProps {
  initialValues: BookFormValues;
  submitLabel: string;
  onSubmit: (values: BookFormValues) => void;
  onCancel: () => void;
}

const COVER_PRESETS = [
  { label: 'CompSci', url: STITCH_IMAGES.bookCleanCode },
  { label: 'Algorithms', url: STITCH_IMAGES.bookAlgorithms },
  { label: 'Math', url: STITCH_IMAGES.bookLinearAlgebra },
  { label: 'Science', url: STITCH_IMAGES.bookOrganicChem },
  { label: 'Design', url: STITCH_IMAGES.bookUxDesign },
];

export const BookForm: React.FC<BookFormProps> = ({
  initialValues,
  submitLabel,
  onSubmit,
  onCancel,
}) => {
  const [uploadError, setUploadError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<BookFormValues>({
    resolver: zodResolver(bookFormSchema),
    defaultValues: initialValues,
  });

  const watched = watch();

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setUploadError('Please select a valid JPG or PNG image file.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setUploadError('Cover image must be under 5MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target?.result;
      if (typeof result === 'string') {
        setValue('imageUrl', result, { shouldValidate: true });
      }
    };
    reader.readAsDataURL(file);
  };

  const inputClass =
    'rounded-DEFAULT border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container px-3.5 py-2.5 font-body text-body-md text-light-on-surface dark:text-dark-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none';

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start"
    >
      {/* Left Form Fields */}
      <div className="lg:col-span-8 bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-xl p-gutter-lg border border-light-outline-variant/60 dark:border-dark-outline-variant shadow-sm flex flex-col gap-gutter-md">
        <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface border-b border-light-surface-container dark:border-dark-outline-variant/50 pb-gutter-sm">
          Book Details
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          <label className="flex flex-col gap-gutter-xs sm:col-span-2">
            <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
              Book Title *
            </span>
            <input
              type="text"
              placeholder="e.g. Clean Code: A Handbook of Agile Software Craftsmanship"
              {...register('title')}
              className={`${inputClass} ${errors.title ? 'border-light-error' : ''}`}
            />
            {errors.title && (
              <span role="alert" className="font-body text-body-sm text-light-error">
                {errors.title.message}
              </span>
            )}
          </label>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
              Author *
            </span>
            <input
              type="text"
              placeholder="e.g. Robert C. Martin"
              {...register('author')}
              className={`${inputClass} ${errors.author ? 'border-light-error' : ''}`}
            />
            {errors.author && (
              <span role="alert" className="font-body text-body-sm text-light-error">
                {errors.author.message}
              </span>
            )}
          </label>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
              Subject / Category *
            </span>
            <select {...register('category')} className={inputClass}>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            {errors.category && (
              <span role="alert" className="font-body text-body-sm text-light-error">
                {errors.category.message}
              </span>
            )}
          </label>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
              ISBN{' '}
              <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant font-normal">
                (Optional)
              </span>
            </span>
            <input
              type="text"
              placeholder="978-0132350884"
              {...register('isbn')}
              className={`${inputClass} font-mono text-mono-md`}
            />
          </label>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
              Edition *
            </span>
            <input
              type="text"
              placeholder="e.g. 4th Edition"
              {...register('edition')}
              className={`${inputClass} ${errors.edition ? 'border-light-error' : ''}`}
            />
            {errors.edition && (
              <span role="alert" className="font-body text-body-sm text-light-error">
                {errors.edition.message}
              </span>
            )}
          </label>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
              Selling Price ($) *
            </span>
            <input
              type="number"
              step="0.01"
              min="0"
              placeholder="22.00"
              {...register('price', { valueAsNumber: true })}
              className={`${inputClass} tabular-nums ${errors.price ? 'border-light-error' : ''}`}
            />
            {errors.price && (
              <span role="alert" className="font-body text-body-sm text-light-error">
                {errors.price.message}
              </span>
            )}
          </label>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
              Original Price ($){' '}
              <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant font-normal">
                (Optional)
              </span>
            </span>
            <input
              type="number"
              step="0.01"
              min="0"
              placeholder="54.00"
              {...register('originalPrice', {
                setValueAs: (v) => (v === '' || v === null || v === undefined ? undefined : Number(v)),
              })}
              className={`${inputClass} tabular-nums ${errors.originalPrice ? 'border-light-error' : ''}`}
            />
            {errors.originalPrice && (
              <span role="alert" className="font-body text-body-sm text-light-error">
                {errors.originalPrice.message}
              </span>
            )}
          </label>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
              Book Condition *
            </span>
            <select {...register('condition')} className={inputClass}>
              <option value="Like New">Like New</option>
              <option value="Good">Good</option>
              <option value="Fair">Fair</option>
            </select>
          </label>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
              Campus Meetup Location *
            </span>
            <select {...register('location')} className={inputClass}>
              {CAMPUS_LOCATIONS.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
              Seller Name *
            </span>
            <input
              type="text"
              {...register('sellerName')}
              className={`${inputClass} ${errors.sellerName ? 'border-light-error' : ''}`}
            />
            {errors.sellerName && (
              <span role="alert" className="font-body text-body-sm text-light-error">
                {errors.sellerName.message}
              </span>
            )}
          </label>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
              Seller Email *
            </span>
            <input
              type="email"
              {...register('sellerEmail')}
              className={`${inputClass} ${errors.sellerEmail ? 'border-light-error' : ''}`}
            />
            {errors.sellerEmail && (
              <span role="alert" className="font-body text-body-sm text-light-error">
                {errors.sellerEmail.message}
              </span>
            )}
          </label>

          <label className="flex flex-col gap-gutter-xs sm:col-span-2">
            <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
              College / University *
            </span>
            <input
              type="text"
              {...register('college')}
              className={`${inputClass} ${errors.college ? 'border-light-error' : ''}`}
            />
            {errors.college && (
              <span role="alert" className="font-body text-body-sm text-light-error">
                {errors.college.message}
              </span>
            )}
          </label>

          <label className="flex flex-col gap-gutter-xs sm:col-span-2">
            <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
              Book Cover Image URL
            </span>
            <input
              type="url"
              placeholder="https://... or upload an image on the right"
              {...register('imageUrl')}
              className={`${inputClass} ${errors.imageUrl ? 'border-light-error' : ''}`}
            />
            {errors.imageUrl && (
              <span role="alert" className="font-body text-body-sm text-light-error">
                {errors.imageUrl.message}
              </span>
            )}
          </label>

          <label className="flex flex-col gap-gutter-xs sm:col-span-2">
            <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
              Description *
            </span>
            <textarea
              rows={3}
              placeholder="Mention any highlights, course code, or swap preferences..."
              {...register('description')}
              className={`${inputClass} ${errors.description ? 'border-light-error' : ''}`}
            />
            {errors.description && (
              <span role="alert" className="font-body text-body-sm text-light-error">
                {errors.description.message}
              </span>
            )}
          </label>
        </div>

        <div className="pt-gutter-sm flex items-center justify-end gap-gutter-sm border-t border-light-surface-container dark:border-dark-outline-variant/50">
          <button
            type="button"
            onClick={onCancel}
            className="px-5 py-2.5 rounded-DEFAULT border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-lg text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-6 py-2.5 rounded-DEFAULT bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary shadow-sm hover:bg-light-primary-container font-label text-label-lg cursor-pointer disabled:opacity-60"
          >
            {submitLabel}
          </button>
        </div>
      </div>

      {/* Right Column: Cover Upload + Live Preview */}
      <div className="lg:col-span-4 flex flex-col gap-gutter-lg">
        <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-xl p-gutter-lg border border-light-outline-variant/60 dark:border-dark-outline-variant shadow-sm">
          <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface mb-gutter-sm">
            Upload Book Cover
          </h2>
          <label className="border-2 border-dashed border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-lg bg-light-surface-container-low dark:bg-dark-surface-container hover:border-light-primary transition-colors flex flex-col items-center justify-center text-center cursor-pointer">
            <span className="w-12 h-12 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-primary dark:text-dark-primary flex items-center justify-center mb-gutter-sm shadow-sm">
              <CloudUpload className="w-6 h-6" aria-hidden="true" />
            </span>
            <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
              Choose cover image
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
              JPG or PNG up to 5MB
            </span>
            <input type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
          </label>
          {uploadError && (
            <p role="alert" className="font-body text-body-sm text-light-error mt-2">
              {uploadError}
            </p>
          )}
          <div className="mt-gutter-md">
            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant block mb-2">
              Or pick a subject cover:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {COVER_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setValue('imageUrl', preset.url, { shouldValidate: true })}
                  className="px-2.5 py-1 rounded-sm border border-light-outline-variant dark:border-dark-outline-variant text-label-sm font-label hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high cursor-pointer"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-xl p-gutter-lg border border-light-outline-variant/60 dark:border-dark-outline-variant shadow-sm">
          <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant uppercase tracking-wide block mb-gutter-sm">
            Live Card Preview
          </span>
          <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container rounded-lg border border-light-outline-variant/60 dark:border-dark-outline-variant overflow-hidden flex flex-col">
            <div className="relative aspect-[3/4] max-h-48 bg-light-surface-container-low dark:bg-dark-surface-container-high overflow-hidden">
              <BookCover
                src={watched.imageUrl || ''}
                alt="Book cover preview"
                title={watched.title || 'Book Title'}
                category={watched.category}
              />
              <div className="absolute top-3 left-3">
                <StatusBadge status="Available" />
              </div>
            </div>
            <div className="p-gutter-md flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-secondary dark:text-dark-secondary uppercase">
                {watched.category}
              </span>
              <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface line-clamp-1">
                {watched.title?.trim() || 'Clean Code Handbook'}
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant line-clamp-1">
                {watched.author?.trim() || 'Robert C. Martin'} · {watched.condition}
              </p>
              <div className="flex items-center gap-gutter-sm pt-1">
                <span className="font-headline text-headline-sm text-light-primary dark:text-dark-primary tabular-nums">
                  {formatCurrency(Number.isFinite(watched.price) ? watched.price : 0)}
                </span>
                {typeof watched.originalPrice === 'number' &&
                  !Number.isNaN(watched.originalPrice) &&
                  watched.originalPrice > (watched.price || 0) && (
                    <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant line-through tabular-nums">
                      {formatCurrency(watched.originalPrice)}
                    </span>
                  )}
              </div>
            </div>
          </article>
        </div>
      </div>
    </form>
  );
};
