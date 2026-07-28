# Product Explorer & Shopping Cart — Next.js State Management

A modern, full-stack Next.js App Router application built with TypeScript, Tailwind CSS, Prisma ORM, Neon PostgreSQL, Zustand, and React Context API to demonstrate clean, correct state placement boundaries in Next.js.

- **GitHub Repository**: [https://github.com/hassamnaveed44/product-explorer.git](https://github.com/hassamnaveed44/product-explorer.git)
- **Database**: Neon PostgreSQL (`neondb`)

---

## State Management Decisions

| Data / Value | State Classification | Primary Storage Location / Tool | Architectural Rationale |
|---|---|---|---|
| **Product Records** | **Server State** | Server Component (`app/products/page.tsx` + Neon DB via Prisma) | Products originate from the database. Fetching inside Server Components keeps server-owned data on the server, avoids client bundle bloat, ensures SEO friendliness, and prevents stale data. |
| **Search, Filters, Sort & Pagination** | **URL State** | `searchParams` (`useSearchParams`, `useRouter`) | Query parameters (`/products?search=phone&category=electronics&sort=price-asc&page=2`) ensure active view shareability, deep linking, bookmarking, and native browser forward/back navigation. |
| **Shopping Cart** | **Global Client State** | Zustand (`store/use-cart-store.ts`) | The shopping cart is shared client state across navbar counter badges, slide-out drawer, and dedicated `/cart` page. Zustand provides fine-grained selectors and persistent `localStorage` sync. |
| **Theme (Light / Dark)** | **Global Client State** | React Context (`providers/theme-provider.tsx`) | Theme is a simple, low-frequency global UI preference. React Context is ideal for cascading theme state top-down without overhead. |
| **Modal & Drawer Visibility** | **Local UI State** | React `useState` | Temporary component-level interactions (product detail quick view modal, cart drawer open/close, mobile nav toggle) are transient and kept local to their host components. |

---

## Architectural Questions & Rationale

### 1. Why Redux Toolkit was not required for this project
Redux Toolkit introduces heavy boilerplate (slices, dispatchers, reducers, thunks, store wrappers). For client-side state in Next.js App Router, server state is handled natively by Server Components. The remaining client state for this project consists of the Shopping Cart (Zustand) and Theme (React Context). Zustand provides a minimal, selector-based hook store with zero boilerplate and automatic `localStorage` persistence, making Redux redundant.

### 2. Why product data was not copied into Zustand
Copying the product catalogue into a global client store like Zustand creates severe architectural antipatterns:
- **Data Duplication**: It duplicates data already fetched by the server.
- **Stale State Mismatches**: If products change on the database, client memory stores become stale unless complex refetching logic is built.
- **Increased Memory & Bundle Size**: Passing complete database arrays into client memory increases JavaScript payload sizes.
Server-owned product data belongs strictly on the server and is rendered inside Server Components.

### 3. Where the Theme Provider was mounted
The `ThemeProvider` is mounted inside `app/layout.tsx` wrapping the `{children}` within the HTML `<body>`. Because `ThemeProvider` is marked with `'use client'`, wrapping `{children}` allows `app/layout.tsx` itself to remain a **Server Component** while seamlessly providing context to child components down the tree.

### 4. Which components contain `'use client'` and why

| Component File | Directive | Justification |
|---|---|---|
| `providers/theme-provider.tsx` | `'use client'` | Manipulates DOM elements (`document.documentElement.classList`) and reads `localStorage`. |
| `store/use-cart-store.ts` | `'use client'` | Uses Zustand `persist` middleware with `localStorage` for client state. |
| `components/navbar.tsx` | `'use client'` | Manages interactive drawer toggles (`useState`), reads current pathname (`usePathname`), and subscribes to Zustand cart badge counter. |
| `components/product-filters.tsx` | `'use client'` | Uses `useSearchParams()`, `usePathname()`, and `router.replace()` to manipulate URL state. |
| `components/product-card.tsx` | `'use client'` | Contains user click event handlers ("Add to Cart", "Quick View") and manages local modal `useState`. |
| `components/product-modal.tsx` | `'use client'` | Handles backdrop click events, local animation states, and dispatches items to Zustand cart store. |
| `components/cart-drawer.tsx` | `'use client'` | Slide-out overlay using local open props and Zustand cart item management. |
| `app/cart/page.tsx` | `'use client'` | Interactive checkout page consuming Zustand cart state, line quantity updates, and order clearing. |

---

## Tech Stack
- **Framework**: Next.js 15 App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **ORM & Database**: Prisma ORM with Neon PostgreSQL Cloud Database
- **Global Client State**: Zustand (with selectors & persistence)
- **UI Theme Context**: React Context API
- **Icons**: Lucide React

---

## Getting Started Locally

1. **Clone Repository**:
   ```bash
   git clone https://github.com/hassamnaveed44/product-explorer.git
   cd product-explorer
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the root directory:
   ```env
   DATABASE_URL="postgresql://neondb_owner:npg_UGVaQZ32tKvi@ep-dry-smoke-axs2xf0l.c-4.us-east-2.aws.neon.tech/neondb?sslmode=require&connect_timeout=30"
   ```

4. **Sync Schema & Seed Neon Database**:
   ```bash
   npx prisma db push
   npx tsx prisma/seed.ts
   ```

5. **Run Development Server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser.
