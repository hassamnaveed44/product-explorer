import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Product, CartItem } from '@/types/product';

/**
 * GLOBAL CLIENT STATE — ZUSTAND CART STORE
 * ---------------------------------------
 * State Management Decision:
 * 1. Why Zustand? The Shopping Cart is client-side dynamic state shared across multiple UI components
 *    (navbar badge count, cart drawer, cart page, product card actions).
 * 2. Why Selectors? Components subscribe strictly to the slice of state they require (e.g. badge counter subscribes
 *    only to total items, avoiding full re-renders of navigation when unrelated fields change).
 * 3. Why NOT Product Records? Server state (products catalogue) remains on the server and is NOT copied into Zustand.
 * 4. Why NOT URL State? Cart is private user state that belongs in persistent client storage, not public URL params.
 */

interface CartStore {
  items: CartItem[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      // Add a product to the cart or increment quantity if already present
      addItem: (product: Product) => {
        set((state) => {
          const existingIndex = state.items.findIndex(
            (item) => item.product.id === product.id
          );

          if (existingIndex > -1) {
            const updatedItems = [...state.items];
            updatedItems[existingIndex] = {
              ...updatedItems[existingIndex],
              quantity: updatedItems[existingIndex].quantity + 1,
            };
            return { items: updatedItems };
          }

          return { items: [...state.items, { product, quantity: 1 }] };
        });
      },

      // Remove a specific product from the cart
      removeItem: (productId: string) => {
        set((state) => ({
          items: state.items.filter((item) => item.product.id !== productId),
        }));
      },

      // Update quantity for a specific product
      updateQuantity: (productId: string, quantity: number) => {
        set((state) => {
          if (quantity <= 0) {
            return {
              items: state.items.filter((item) => item.product.id !== productId),
            };
          }
          return {
            items: state.items.map((item) =>
              item.product.id === productId ? { ...item, quantity } : item
            ),
          };
        });
      },

      // Clear all items in cart
      clearCart: () => set({ items: [] }),
    }),
    {
      name: 'cart-storage', // Key in localStorage
      storage: createJSONStorage(() => localStorage),
    }
  )
);

// Selector helpers for performance & clean component consumption
export const selectTotalItems = (state: CartStore) =>
  state.items.reduce((total, item) => total + item.quantity, 0);

export const selectTotalPrice = (state: CartStore) =>
  state.items.reduce((total, item) => total + item.product.price * item.quantity, 0);
