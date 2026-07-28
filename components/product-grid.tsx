import React from 'react';
import { PackageX } from 'lucide-react';
import { Product } from '@/types/product';
import { ProductCard } from './product-card';

/**
 * SERVER COMPONENT — PRODUCT GRID
 * -------------------------------
 * State Management Decision:
 * Renders product cards passed directly from Server Component (app/products/page.tsx).
 * If no products match the current URL searchParams, renders a helpful empty state.
 */

interface ProductGridProps {
  products: Product[];
}

export function ProductGrid({ products }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-12 text-center max-w-lg mx-auto my-12 shadow-sm">
        <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-4 text-slate-400">
          <PackageX className="w-8 h-8" />
        </div>
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
          No Products Found
        </h3>
        <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-6">
          We couldn&apos;t find any products matching your active filter criteria. Try adjusting your search term or clearing selected categories.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
