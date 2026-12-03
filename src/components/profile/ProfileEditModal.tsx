import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { X } from 'lucide-react';
import { ProfileFormValues, StudentProfile } from '../../types';
import { profileFormSchema } from '../../utils/validation';

interface ProfileEditModalProps {
  isOpen: boolean;
  profile: StudentProfile;
  onSave: (updated: StudentProfile) => void;
  onClose: () => void;
}

export const ProfileEditModal: React.FC<ProfileEditModalProps> = ({
  isOpen,
  profile,
  onSave,
  onClose,
}) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: profile,
  });

  useEffect(() => {
    if (isOpen) {
      reset(profile);
    }
  }, [isOpen, profile, reset]);

  if (!isOpen) return null;

  const inputClass =
    'rounded-DEFAULT border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container px-3 py-2 font-body text-body-md text-light-on-surface dark:text-dark-on-surface focus:border-light-primary focus:outline-none';

  const onSubmit = (values: ProfileFormValues) => {
    onSave({
      ...profile,
      ...values,
      avatarUrl: values.avatarUrl.trim() || profile.avatarUrl,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-light-on-surface/40 dark:bg-black/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-profile-title"
      onClick={onClose}
    >
      <div
        className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant/70 dark:border-dark-outline-variant shadow-xl p-gutter-lg max-w-lg w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between mb-gutter-md">
          <h2 id="edit-profile-title" className="font-headline text-headline-sm">
            Edit Student Profile
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-8 h-8 rounded-full hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </header>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-gutter-md">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md">Full Name</span>
              <input type="text" {...register('name')} className={inputClass} />
              {errors.name && (
                <span className="text-body-sm text-light-error">{errors.name.message}</span>
              )}
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md">University Email</span>
              <input type="email" {...register('email')} className={inputClass} />
              {errors.email && (
                <span className="text-body-sm text-light-error">{errors.email.message}</span>
              )}
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md">College / University</span>
              <input type="text" {...register('college')} className={inputClass} />
              {errors.college && (
                <span className="text-body-sm text-light-error">{errors.college.message}</span>
              )}
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md">Department</span>
              <input type="text" {...register('department')} className={inputClass} />
              {errors.department && (
                <span className="text-body-sm text-light-error">{errors.department.message}</span>
              )}
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md">Year of Study</span>
              <input type="text" {...register('yearOfStudy')} className={inputClass} />
              {errors.yearOfStudy && (
                <span className="text-body-sm text-light-error">{errors.yearOfStudy.message}</span>
              )}
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md">Account Role</span>
              <select {...register('role')} className={inputClass}>
                <option value="Admin">Admin</option>
                <option value="User">User</option>
              </select>
              {errors.role && (
                <span className="text-body-sm text-light-error">{errors.role.message}</span>
              )}
            </label>

            <label className="flex flex-col gap-gutter-xs sm:col-span-2">
              <span className="font-label text-label-md">Profile Image URL</span>
              <input type="url" {...register('avatarUrl')} className={inputClass} />
              {errors.avatarUrl && (
                <span className="text-body-sm text-light-error">{errors.avatarUrl.message}</span>
              )}
            </label>

            <label className="flex flex-col gap-gutter-xs sm:col-span-2">
              <span className="font-label text-label-md">Short Bio</span>
              <textarea rows={3} {...register('bio')} className={inputClass} />
              {errors.bio && (
                <span className="text-body-sm text-light-error">{errors.bio.message}</span>
              )}
            </label>
          </div>

          <footer className="flex justify-end gap-gutter-sm pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-DEFAULT border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-lg cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-DEFAULT bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg cursor-pointer"
            >
              Save Changes
            </button>
          </footer>
        </form>
      </div>
    </div>
  );
};
