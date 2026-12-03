import React from 'react';
import { Link } from 'react-router-dom';
import {
  Atom,
  BookOpen,
  Briefcase,
  Calculator,
  Code2,
  FlaskConical,
  GraduationCap,
  Wrench,
} from 'lucide-react';
import { Book, BookCategory } from '../../types';

interface CategoryGridProps {
  books: Book[];
}

const CATEGORY_META: Array<{
  name: BookCategory;
  icon: React.FC<{ className?: string }>;
  badgeClass: string;
}> = [
  {
    name: 'Computer Science',
    icon: Code2,
    badgeClass: 'bg-accent-soft text-light-secondary dark:bg-dark-secondary-container/40 dark:text-dark-secondary',
  },
  {
    name: 'Engineering',
    icon: Wrench,
    badgeClass: 'bg-light-surface-container-low text-light-primary dark:bg-dark-surface-container-high dark:text-dark-primary',
  },
  {
    name: 'Mathematics',
    icon: Calculator,
    badgeClass: 'bg-info-container text-on-info-container',
  },
  {
    name: 'Physics',
    icon: Atom,
    badgeClass: 'bg-light-secondary-container text-light-on-secondary-container',
  },
  {
    name: 'Chemistry',
    icon: FlaskConical,
    badgeClass: 'bg-success-container text-on-success-container',
  },
  {
    name: 'Business',
    icon: Briefcase,
    badgeClass: 'bg-warning-container text-on-warning-container',
  },
  {
    name: 'Literature',
    icon: BookOpen,
    badgeClass: 'bg-light-tertiary-container/15 text-light-tertiary dark:bg-dark-tertiary-container/40 dark:text-dark-tertiary',
  },
  {
    name: 'Competitive Exams',
    icon: GraduationCap,
    badgeClass: 'bg-success-container text-on-success-container',
  },
];

export const CategoryGrid: React.FC<CategoryGridProps> = ({ books }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-md items-stretch">
      {CATEGORY_META.map((cat) => {
        const Icon = cat.icon;
        const count = books.filter((b) => b.category === cat.name).length;
        return (
          <Link
            key={cat.name}
            to={`/explore?category=${encodeURIComponent(cat.name)}`}
            className="h-full bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-lg p-gutter-md border border-light-outline-variant/60 dark:border-dark-outline-variant shadow-sm hover:shadow-md hover:border-light-primary/40 transition-all duration-150 flex items-center gap-gutter-sm"
          >
            <span
              className={`w-10 h-10 rounded-md flex items-center justify-center shrink-0 ${cat.badgeClass}`}
            >
              <Icon className="w-5 h-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface truncate">
                {cat.name}
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                {count} {count === 1 ? 'book' : 'books'}
              </p>
            </div>
          </Link>
        );
      })}
    </div>
  );
};
