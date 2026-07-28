'use client';

import React, { useTransition } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { Search, SlidersHorizontal, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * URL STATE COMPONENT — SEARCH, FILTERS, SORTING & PAGINATION
 * -----------------------------------------------------------
 * State Management Decision:
 * 1. Why URL State? Filters and pagination represent the current view of a resource. Storing them in URL searchParams
 *    ensures link shareability, bookmarking, and native browser forward/back navigation.
 * 2. Why NOT Zustand or Context? Filters do not belong in client memory stores because refreshing the page
 *    would wipe out the user's active search/page view unless manually synced.
 * 3. Synchronization: Uses Next.js `useSearchParams()` to read URL state and `router.replace()` to write updates.
 */

interface ProductFiltersProps {
  categories: string[];
  totalProducts: number;
  totalPages: number;
  currentPage: number;
}

export function ProductFilters({
  categories,
  totalProducts,
  totalPages,
  currentPage,
}: ProductFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  // Read current URL State values
  const currentSearch = searchParams.get('search') || '';
  const currentCategory = searchParams.get('category') || 'all';
  const currentSort = searchParams.get('sort') || 'newest';

  // Helper to update URL searchParams cleanly
  const updateUrlParam = (key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString());

    if (value && value !== '' && value !== 'all') {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    // Reset pagination to page 1 whenever search, category, or sorting changes
    if (key !== 'page') {
      params.delete('page');
    }

    startTransition(() => {
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    });
  };

  // Reset all URL filters back to default
  const handleClearFilters = () => {
    startTransition(() => {
      router.replace(pathname, { scroll: false });
    });
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm mb-8 transition-colors duration-200">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
        {/* Search Input (URL State: searchParams.get('search')) */}
        <div className="relative flex-1 max-w-lg">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500" />
          <input
            type="text"
            placeholder="Search products by name or description..."
            defaultValue={currentSearch}
            onChange={(e) => updateUrlParam('search', e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800/60 text-slate-900 dark:text-white rounded-xl border border-slate-200 dark:border-slate-700/60 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm transition"
          />
        </div>

        {/* Sort Select & Clear Filters (URL State: searchParams.get('sort')) */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-slate-500 dark:text-slate-400" />
            <select
              value={currentSort}
              onChange={(e) => updateUrlParam('sort', e.target.value)}
              className="bg-slate-50 dark:bg-slate-800/60 text-slate-900 dark:text-white text-sm font-medium rounded-xl border border-slate-200 dark:border-slate-700/60 px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition cursor-pointer"
            >
              <option value="newest">Sort by: Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating-desc">Highest Rated</option>
              <option value="name-asc">Name: A to Z</option>
            </select>
          </div>

          {(currentSearch || currentCategory !== 'all' || currentSort !== 'newest' || currentPage > 1) && (
            <button
              onClick={handleClearFilters}
              className="flex items-center gap-1.5 px-3 py-2.5 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-xl transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Category Pills (URL State: searchParams.get('category')) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <button
          onClick={() => updateUrlParam('category', 'all')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
            currentCategory === 'all'
              ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          All Categories
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => updateUrlParam('category', cat)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              currentCategory.toLowerCase() === cat.toLowerCase()
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Pagination Controls & Total Results Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80 text-xs text-slate-500 dark:text-slate-400">
        <div>
          Showing <span className="font-semibold text-slate-900 dark:text-white">{totalProducts}</span> products
          {isPending && <span className="ml-2 text-indigo-500 font-medium">Updating results...</span>}
        </div>

        {totalPages > 1 && (
          <div className="flex items-center gap-2">
            <button
              disabled={currentPage <= 1 || isPending}
              onClick={() => updateUrlParam('page', String(currentPage - 1))}
              className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-700 dark:text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-200 dark:hover:bg-slate-700 transition"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-semibold px-2 text-slate-900 dark:text-white">
              Page {currentPage} of {totalPages}
            </span>
            <button
              disabled={currentPage >= totalPages || isPending}
              onClick={() => updateUrlParam('page', String(currentPage + 1))}
              className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-700 dark:text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-200 dark:hover:bg-slate-700 transition"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
