import React from 'react';

/**
 * FOOTER COMPONENT
 * ----------------
 * Highlights the key state management architectural boundaries maintained in the project.
 */
export function Footer() {
  return (
    <footer className="w-full bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-10 mt-16 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-1">
            Next.js App Router State Placement Architecture
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Strict separation of Server State, URL State, Zustand Global Cart State, Theme Context & Local UI State.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 text-[11px] font-semibold">
          <span className="px-2.5 py-1 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 rounded-md border border-emerald-200/50 dark:border-emerald-800/40">
            Server State: Neon DB
          </span>
          <span className="px-2.5 py-1 bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400 rounded-md border border-sky-200/50 dark:border-sky-800/40">
            URL State: searchParams
          </span>
          <span className="px-2.5 py-1 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 rounded-md border border-indigo-200/50 dark:border-indigo-800/40">
            Cart: Zustand
          </span>
          <span className="px-2.5 py-1 bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 rounded-md border border-amber-200/50 dark:border-amber-800/40">
            Theme: Context
          </span>
        </div>
      </div>
    </footer>
  );
}
