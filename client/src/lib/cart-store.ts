import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem } from '@shared/cart-schema';

interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  getTotalAmount: () => number;
  getTotalItems: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      
      addItem: (item: CartItem) => 
        set((state) => {
          const existingItem = state.items.find(i => i.id === item.id);
          if (existingItem) {
            return {
              items: state.items.map(i => 
                i.id === item.id 
                  ? { ...i, quantity: i.quantity + 1 }
                  : i
              )
            };
          }
          return { items: [...state.items, { ...item, quantity: 1 }] };
        }),
      
      removeItem: (id: string) =>
        set((state) => ({
          items: state.items.filter(item => item.id !== id)
        })),
      
      updateQuantity: (id: string, quantity: number) =>
        set((state) => ({
          items: quantity <= 0 
            ? state.items.filter(item => item.id !== id)
            : state.items.map(item => 
                item.id === id ? { ...item, quantity } : item
              )
        })),
      
      clearCart: () => set({ items: [] }),
      
      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
      
      getTotalAmount: () => {
        const items = get().items;
        return items.reduce((total, item) => {
          const price = parseFloat(item.price.replace(/[₹$,]/g, ''));
          return total + (price * item.quantity);
        }, 0);
      },
      
      getTotalItems: () => {
        const items = get().items;
        return items.reduce((total, item) => total + item.quantity, 0);
      }
    }),
    {
      name: 'azron-cart'
    }
  )
);