import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
  id: string; // unique item id (e.g. `${productId}-${variantId || 'default'}`)
  productId: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  variantId?: string;
  variantAttributes?: Record<string, string>;
}

interface CartStore {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'id' | 'quantity'> & { id?: string; quantity?: number }) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  getItemCount: () => number;
  getSubtotal: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [
        {
          id: 'prod-1-default',
          productId: 'prod-1',
          name: 'Smart Watch Series 9',
          price: 299.99,
          image: '/cat_wearables.jpg',
          quantity: 1,
        }
      ],
      addItem: (newItem) => {
        const { items } = get();
        // Generate a composite key for variant uniqueness
        const targetId = newItem.id || (newItem.variantId ? `${newItem.productId}-${newItem.variantId}` : `${newItem.productId}-default`);
        const existingIndex = items.findIndex((i) => i.id === targetId);

        if (existingIndex > -1) {
          const updated = [...items];
          updated[existingIndex].quantity += newItem.quantity || 1;
          set({ items: updated });
        } else {
          set({
            items: [
              ...items,
              {
                ...newItem,
                id: targetId,
                quantity: newItem.quantity || 1,
              },
            ],
          });
        }
      },
      removeItem: (id) => {
        set({ items: get().items.filter((i) => i.id !== id) });
      },
      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id);
          return;
        }
        set({
          items: get().items.map((i) =>
            i.id === id ? { ...i, quantity } : i
          ),
        });
      },
      clearCart: () => set({ items: [] }),
      getItemCount: () => get().items.reduce((acc, item) => acc + item.quantity, 0),
      getSubtotal: () =>
        get().items.reduce((acc, item) => acc + item.price * item.quantity, 0),
    }),
    {
      name: 'techverse-cart-storage',
    }
  )
);
