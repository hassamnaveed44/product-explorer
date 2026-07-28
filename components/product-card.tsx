'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Star, ShoppingBag, Eye, Check } from 'lucide-react';
import { Product } from '@/types/product';
import { useCartStore } from '@/store/use-cart-store';
import { ProductModal } from './product-modal';

/**
 * CLIENT COMPONENT — PRODUCT CARD
 * -------------------------------
 * State Management Decision:
 * 1. Why Client Component? Contains interactive handlers ("Add to Cart" button & "Quick View" modal trigger).
 * 2. Zustand Integration: Subscribes only to `addItem` action via selector (`useCartStore(state => state.addItem)`).
 * 3. Local UI State: Manages `isModalOpen` using React `useState` locally without cluttering global state.
 */

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [added, setAdded] = useState(false);

  // Subscribe strictly to the `addItem` action from Zustand store
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <>
      <div className="group relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
        <div>
          {/* Image Container */}
          <div className="relative aspect-4/3 w-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
            {/* Category Tag */}
            <span className="absolute top-3 left-3 px-3 py-1 bg-white/90 dark:bg-slate-900/90 backdrop-blur text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 rounded-full border border-slate-200/60 dark:border-slate-800/60">
              {product.category}
            </span>

            {/* Quick View Button Overlay */}
            <button
              onClick={() => setIsModalOpen(true)}
              className="absolute inset-0 bg-slate-900/30 opacity-0 group-hover:opacity-100 backdrop-blur-[2px] transition-opacity flex items-center justify-center gap-2 text-white font-medium text-xs bg-slate-900/40"
            >
              <span className="bg-white/90 dark:bg-slate-900/90 text-slate-900 dark:text-white px-3.5 py-2 rounded-xl flex items-center gap-1.5 shadow-lg border border-slate-200 dark:border-slate-800">
                <Eye className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                Quick View
              </span>
            </button>
          </div>

          {/* Product Details */}
          <div className="p-5">
            <div className="flex items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-1">
                <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {product.rating.toFixed(1)}
                </span>
                <span className="text-[11px] text-slate-400">({product.reviewCount})</span>
              </div>
              <span className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded">
                Stock: {product.stock}
              </span>
            </div>

            <h3 className="font-bold text-slate-900 dark:text-white text-base leading-snug line-clamp-1 mb-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
              {product.name}
            </h3>

            <p className="text-slate-500 dark:text-slate-400 text-xs line-clamp-2 mb-4 leading-relaxed">
              {product.description}
            </p>
          </div>
        </div>

        {/* Card Footer: Price & Add to Cart */}
        <div className="px-5 pb-5 pt-0 flex items-center justify-between border-t border-slate-100 dark:border-slate-800/60 mt-auto">
          <div>
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-medium">Price</span>
            <span className="text-lg font-bold text-slate-900 dark:text-white">
              ${product.price.toFixed(2)}
            </span>
          </div>

          <button
            onClick={handleAddToCart}
            className={`px-4 py-2.5 rounded-xl font-semibold text-xs flex items-center gap-1.5 transition-all shadow-md ${
              added
                ? 'bg-emerald-600 text-white shadow-emerald-500/20'
                : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-500/20'
            }`}
          >
            {added ? (
              <>
                <Check className="w-3.5 h-3.5" /> Added
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" /> Add to Cart
              </>
            )}
          </button>
        </div>
      </div>

      {/* Product Detail Modal (Local UI State controlled) */}
      <ProductModal
        product={product}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
