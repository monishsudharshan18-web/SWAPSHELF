import React from 'react';
import { LayoutGrid, List, RotateCcw, Search } from 'lucide-react';
import { CATEGORIES } from '../../utils/seedData';

export type SortOption = 'newest' | 'price-asc' | 'price-desc' | 'popular';
export type PriceRangeOption = 'all' | 'under25' | '25to40' | 'over40';

interface BookFiltersProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  category: string;
  onCategoryChange: (value: string) => void;
  priceRange: PriceRangeOption;
  onPriceRangeChange: (value: PriceRangeOption) => void;
  condition: string;
  onConditionChange: (value: string) => void;
  availability: string;
  onAvailabilityChange: (value: string) => void;
  sortBy: SortOption;
  onSortChange: (value: SortOption) => void;
  viewMode: 'grid' | 'list';
  onViewModeChange: (mode: 'grid' | 'list') => void;
  resultsCount: number;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
}

export const BookFilters: React.FC<BookFiltersProps> = ({
  searchQuery,
  onSearchChange,
  category,
  onCategoryChange,
  priceRange,
  onPriceRangeChange,
  condition,
  onConditionChange,
  availability,
  onAvailabilityChange,
  sortBy,
  onSortChange,
  viewMode,
  onViewModeChange,
  resultsCount,
  hasActiveFilters,
  onClearFilters,
}) => {
  const selectClass =
    'rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low px-3.5 py-1.5 font-label text-label-md text-light-on-surface dark:text-dark-on-surface focus:border-light-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary';

  return (
    <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-xl p-gutter-md lg:p-gutter-lg border border-light-outline-variant/60 dark:border-dark-outline-variant shadow-sm flex flex-col gap-gutter-md">
      <div className="flex flex-col md:flex-row gap-gutter-md items-stretch md:items-center">
        <div className="relative flex-1 flex items-center">
          <span
            aria-hidden="true"
            className="absolute left-4 text-light-on-surface-variant dark:text-dark-on-surface-variant pointer-events-none flex items-center"
          >
            <Search className="w-5 h-5" />
          </span>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by book title, author, or subject..."
            aria-label="Search by book title, author, or subject"
            className="w-full rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container pl-11 pr-4 py-3 font-body text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant focus:border-light-primary focus:bg-light-surface-container-lowest dark:focus:bg-dark-surface-container-high focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-gutter-sm">
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            aria-label="Sort books"
            className="rounded-DEFAULT border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low px-3.5 py-2.5 font-label text-label-md text-light-on-surface dark:text-dark-on-surface focus:border-light-primary focus:outline-none"
          >
            <option value="newest">Sort: Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="popular">Most Popular</option>
          </select>

          <div
            className="inline-flex rounded-DEFAULT border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container p-1"
            role="group"
            aria-label="View mode"
          >
            <button
              type="button"
              onClick={() => onViewModeChange('grid')}
              aria-label="Grid view"
              aria-pressed={viewMode === 'grid'}
              className={`px-2.5 py-1.5 rounded-sm transition-colors cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-primary dark:text-dark-primary shadow-sm'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              <LayoutGrid className="w-[18px] h-[18px]" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onViewModeChange('list')}
              aria-label="List view"
              aria-pressed={viewMode === 'list'}
              className={`px-2.5 py-1.5 rounded-sm transition-colors cursor-pointer ${
                viewMode === 'list'
                  ? 'bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-primary dark:text-dark-primary shadow-sm'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              <List className="w-[18px] h-[18px]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Filter Selectors */}
      <div className="flex flex-wrap items-center gap-gutter-sm pt-2 border-t border-light-surface-container dark:border-dark-outline-variant/50">
        <select
          value={category}
          onChange={(e) => onCategoryChange(e.target.value)}
          aria-label="Filter by category"
          className={selectClass}
        >
          <option value="all">All Categories</option>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          value={priceRange}
          onChange={(e) => onPriceRangeChange(e.target.value as PriceRangeOption)}
          aria-label="Filter by price range"
          className={selectClass}
        >
          <option value="all">Any Price</option>
          <option value="under25">Under $25</option>
          <option value="25to40">$25 – $40</option>
          <option value="over40">Over $40</option>
        </select>

        <select
          value={condition}
          onChange={(e) => onConditionChange(e.target.value)}
          aria-label="Filter by condition"
          className={selectClass}
        >
          <option value="all">All Conditions</option>
          <option value="Like New">Like New</option>
          <option value="Good">Good</option>
          <option value="Fair">Fair</option>
        </select>

        <select
          value={availability}
          onChange={(e) => onAvailabilityChange(e.target.value)}
          aria-label="Filter by availability"
          className={selectClass}
        >
          <option value="all">All Availability</option>
          <option value="Available">Available</option>
          <option value="Reserved">Reserved</option>
          <option value="Exchanged">Exchanged</option>
          <option value="Sold">Sold</option>
        </select>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-light-secondary dark:text-dark-secondary hover:bg-accent-soft dark:hover:bg-dark-secondary-container/30 font-label text-label-md transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Clear filters</span>
          </button>
        )}

        <span className="ml-auto font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
          Showing {resultsCount} {resultsCount === 1 ? 'book' : 'books'}
        </span>
      </div>
    </section>
  );
};
