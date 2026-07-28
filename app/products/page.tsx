import React from 'react';
import { getProducts } from '@/services/products';
import { ProductFilters } from '@/components/product-filters';
import { ProductGrid } from '@/components/product-grid';

/**
 * SERVER COMPONENT — PRODUCT CATALOGUE PAGE
 * -----------------------------------------
 * State Management Decision:
 * 1. Product Records (Server State): Fetched directly on the server inside this Server Component via `getProducts(filters)`.
 *    Data ownership remains on the server. Data is NEVER copied into Zustand or Context stores.
 * 2. Search, Filters, Sort, Pagination (URL State): Read from `searchParams` passed directly by Next.js App Router.
 *    Example: /products?search=phone&category=electronics&sort=price-asc&page=2
 */

interface ProductsPageProps {
  searchParams: Promise<{
    search?: string;
    category?: string;
    sort?: 'price-asc' | 'price-desc' | 'rating-desc' | 'name-asc';
    page?: string;
  }>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  // Await searchParams in Next.js 15 App Router
  const resolvedParams = await searchParams;

  const page = Number(resolvedParams.page) || 1;

  // Query database on server using URL State filters
  const { products, totalProducts, totalPages, currentPage, categories } =
    await getProducts({
      search: resolvedParams.search,
      category: resolvedParams.category,
      sort: resolvedParams.sort,
      page,
      limit: 8,
    });

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            Server-Side Data Fetching
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-1">
            Product Catalogue
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-2 max-w-xl">
            Explore curated products directly powered by Neon PostgreSQL server state and URL searchParams state.
          </p>
        </div>
      </div>

      {/* URL State Controls (Client Component reading & writing searchParams) */}
      <ProductFilters
        categories={categories}
        totalProducts={totalProducts}
        totalPages={totalPages}
        currentPage={currentPage}
      />

      {/* Server Rendered Product Grid */}
      <ProductGrid products={products} />
    </div>
  );
}
