/**
 * Product & State Architecture Type Definitions
 */

// Core Product record interface (Server State model)
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  rating: number;
  reviewCount: number;
  image: string;
  stock: number;
  createdAt?: Date | string;
  updatedAt?: Date | string;
}

// URL State query parameters interface
export interface ProductFilters {
  search?: string;
  category?: string;
  sort?: 'price-asc' | 'price-desc' | 'rating-desc' | 'name-asc';
  page?: number;
  limit?: number;
}

// Result structure returned by Server Component data query
export interface ProductQueryResult {
  products: Product[];
  totalProducts: number;
  totalPages: number;
  currentPage: number;
  categories: string[];
}

// Global Client State: Shopping Cart Item interface
export interface CartItem {
  product: Product;
  quantity: number;
}
