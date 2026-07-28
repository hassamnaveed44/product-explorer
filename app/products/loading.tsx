import React from 'react';

/**
 * LOADING STATE COMPONENT
 * -----------------------
 * Automatic Next.js loading fallback for the products catalogue server component.
 */
export default function ProductsLoading() {
  return (
    <div className="space-y-8 animate-pulse">
      {/* Header Skeleton */}
      <div className="space-y-3 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div className="h-4 w-32 bg-slate-200 dark:bg-slate-800 rounded" />
        <div className="h-8 w-64 bg-slate-200 dark:bg-slate-800 rounded-lg" />
        <div className="h-4 w-96 bg-slate-200 dark:bg-slate-800 rounded" />
      </div>

      {/* Filter Skeleton */}
      <div className="h-32 bg-slate-200 dark:bg-slate-800/60 rounded-2xl w-full" />

      {/* Products Grid Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-4 shadow-sm"
          >
            <div className="aspect-4/3 w-full bg-slate-200 dark:bg-slate-800 rounded-xl" />
            <div className="h-4 w-3/4 bg-slate-200 dark:bg-slate-800 rounded" />
            <div className="h-3 w-1/2 bg-slate-200 dark:bg-slate-800 rounded" />
            <div className="flex justify-between items-center pt-2">
              <div className="h-6 w-16 bg-slate-200 dark:bg-slate-800 rounded" />
              <div className="h-8 w-24 bg-slate-200 dark:bg-slate-800 rounded-xl" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
