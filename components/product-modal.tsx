'use client';

import React from 'react';
import Image from 'next/image';
import { X, Star, ShoppingBag, Check } from 'lucide-react';
import { Product } from '@/types/product';
import { useCartStore } from '@/store/use-cart-store';

/**
 * LOCAL UI STATE COMPONENT — PRODUCT DETAIL MODAL
 * -----------------------------------------------
 * State Management Decision:
 * 1. Modal visibility & selected product are controlled by local React component `useState` in product-card.tsx.
 * 2. Why NOT global state? Modal open/close is temporary UI interaction local to the current screen.
 * 3. Add to Cart action dispatches directly to Zustand `useCartStore`.
 */

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProductModal({ product, isOpen, onClose }: ProductModalProps) {
  const addItem = useCartStore((state) => state.addItem);
  const [added, setAdded] = React.useState(false);

  if (!isOpen || !product) return null;

  const handleAddToCart = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 text-slate-400 hover:text-slate-700 dark:hover:text-white bg-slate-100 dark:bg-slate-800 rounded-full transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Product Image */}
          <div className="relative h-64 md:h-full bg-slate-100 dark:bg-slate-800 min-h-[280px]">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <span className="absolute top-4 left-4 px-3 py-1 bg-white/90 dark:bg-slate-900/90 backdrop-blur text-xs font-semibold text-indigo-600 dark:text-indigo-400 rounded-full border border-slate-200 dark:border-slate-800">
              {product.category}
            </span>
          </div>

          {/* Details */}
          <div className="p-6 md:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1.5 mb-2">
                <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                <span className="text-sm font-semibold text-slate-900 dark:text-white">
                  {product.rating.toFixed(1)}
                </span>
                <span className="text-xs text-slate-400">({product.reviewCount} reviews)</span>
              </div>

              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                {product.name}
              </h2>

              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-6">
                {product.description}
              </p>
            </div>

            <div>
              <div className="flex items-baseline justify-between mb-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                <div>
                  <span className="text-xs text-slate-400 block">Price</span>
                  <span className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                    ${product.price.toFixed(2)}
                  </span>
                </div>
                <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-1 rounded-md">
                  In Stock ({product.stock})
                </span>
              </div>

              <button
                onClick={handleAddToCart}
                className={`w-full py-3.5 px-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all shadow-lg ${
                  added
                    ? 'bg-emerald-600 text-white shadow-emerald-500/20'
                    : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-500/25'
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4" /> Added to Cart
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" /> Add to Shopping Cart
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
