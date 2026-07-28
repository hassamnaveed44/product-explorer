'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag, Sun, Moon, Menu, X, Store } from 'lucide-react';
import { useTheme } from '@/providers/theme-provider';
import { useCartStore, selectTotalItems } from '@/store/use-cart-store';
import { CartDrawer } from './cart-drawer';

/**
 * CLIENT COMPONENT — NAVBAR & APPLICATION HEADER
 * ----------------------------------------------
 * State Management Decision:
 * 1. Global Client State (Context): Theme toggle uses `useTheme()` to trigger dark/light mode context.
 * 2. Global Client State (Zustand): Cart counter subscribes strictly to `selectTotalItems` selector to prevent
 *    unnecessary re-renders of navigation when non-item cart properties change.
 * 3. Local UI State: Manages `isCartOpen` (drawer) and `isMobileMenuOpen` using local React `useState`.
 * 4. Hydration Safety: Uses `mounted` state to prevent Next.js SSR hydration mismatches with persistent localStorage stores.
 */

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Subscribe strictly to the total items selector from Zustand store
  const totalItems = useCartStore(selectTotalItems);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo & Brand */}
          <Link href="/products" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform">
              <Store className="w-5 h-5" />
            </div>
            <div>
              <span className="font-extrabold text-lg text-slate-900 dark:text-white tracking-tight">
                Product<span className="text-indigo-600 dark:text-indigo-400">Explorer</span>
              </span>
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400 -mt-1">
                State Demo App
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100/80 dark:bg-slate-800/60 p-1.5 rounded-2xl border border-slate-200/60 dark:border-slate-700/50">
            <Link
              href="/products"
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                pathname === '/products' || pathname === '/'
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Product Catalogue
            </Link>
            <Link
              href="/cart"
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                pathname === '/cart'
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Cart Page
            </Link>
          </nav>

          {/* Action Buttons: Theme Toggle & Cart Drawer Trigger */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Theme Toggle (React Context API) */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle Theme"
              className="p-2.5 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition"
            >
              {mounted && theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-indigo-600" />
              )}
            </button>

            {/* Cart Drawer Trigger (Zustand State Badge Counter) */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-2 px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow-md shadow-indigo-500/20 transition group"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Cart</span>
              {mounted && (
                <span className="bg-white text-indigo-600 text-[11px] font-extrabold px-2 py-0.5 rounded-full shadow-inner">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Mobile Navigation Toggle (Local UI State) */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 rounded-xl"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu (Local UI State controlled) */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 space-y-2">
            <Link
              href="/products"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm font-semibold rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Product Catalogue
            </Link>
            <Link
              href="/cart"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm font-semibold rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Cart Overview
            </Link>
          </div>
        )}
      </header>

      {/* Cart Drawer (Local UI State isOpen) */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
