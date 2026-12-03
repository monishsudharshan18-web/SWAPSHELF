import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import { useSwapShelf } from '../hooks/useSwapShelf';
import { BookCard } from '../components/books/BookCard';
import { BookFilters, PriceRangeOption, SortOption } from '../components/books/BookFilters';
import { EmptyState } from '../components/common/EmptyState';

export const ExploreBooks: React.FC = () => {
  const { books, settings } = useSwapShelf();
  const [searchParams, setSearchParams] = useSearchParams();

  const [searchQuery, setSearchQuery] = useState(() => searchParams.get('q') ?? '');
  const [category, setCategory] = useState(() => searchParams.get('category') ?? 'all');
  const [priceRange, setPriceRange] = useState<PriceRangeOption>('all');
  const [condition, setCondition] = useState('all');
  const [availability, setAvailability] = useState('all');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  useEffect(() => {
    const paramQ = searchParams.get('q');
    const paramCat = searchParams.get('category');
    if (paramQ !== null) setSearchQuery(paramQ);
    if (paramCat !== null) setCategory(paramCat);
  }, [searchParams]);

  const filteredBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = books.filter((book) => {
      const matchesSearch =
        !q ||
        book.title.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q) ||
        book.category.toLowerCase().includes(q) ||
        (book.isbn?.toLowerCase().includes(q) ?? false);

      const matchesCategory = category === 'all' || book.category === category;

      const matchesPrice =
        priceRange === 'all' ||
        (priceRange === 'under25' && book.price < 25) ||
        (priceRange === '25to40' && book.price >= 25 && book.price <= 40) ||
        (priceRange === 'over40' && book.price > 40);

      const matchesCondition = condition === 'all' || book.condition === condition;
      const matchesAvailability = availability === 'all' || book.availability === availability;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesPrice &&
        matchesCondition &&
        matchesAvailability
      );
    });

    return filtered.sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'popular') return b.popularity - a.popularity;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [books, searchQuery, category, priceRange, condition, availability, sortBy]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    category !== 'all' ||
    priceRange !== 'all' ||
    condition !== 'all' ||
    availability !== 'all';

  const handleClearFilters = () => {
    setSearchQuery('');
    setCategory('all');
    setPriceRange('all');
    setCondition('all');
    setAvailability('all');
    setSearchParams({});
  };

  const gridClass =
    viewMode === 'list'
      ? 'grid grid-cols-1 gap-gutter-md'
      : settings.compactDensity
      ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-gutter-lg items-stretch'
      : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch';

  return (
    <div className="flex flex-col gap-gutter-lg">
      <BookFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        category={category}
        onCategoryChange={setCategory}
        priceRange={priceRange}
        onPriceRangeChange={setPriceRange}
        condition={condition}
        onConditionChange={setCondition}
        availability={availability}
        onAvailabilityChange={setAvailability}
        sortBy={sortBy}
        onSortChange={setSortBy}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        resultsCount={filteredBooks.length}
        hasActiveFilters={hasActiveFilters}
        onClearFilters={handleClearFilters}
      />

      {filteredBooks.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="No matching books found"
          description="No textbooks matched your current search or filter criteria. Try clearing your price range or searching by author."
          actionLabel="Clear All Filters"
          onAction={handleClearFilters}
        />
      ) : (
        <section aria-label="Book marketplace listings" className={gridClass}>
          {filteredBooks.map((book) => (
            <BookCard key={book.id} book={book} viewMode={viewMode} />
          ))}
        </section>
      )}
    </div>
  );
};
