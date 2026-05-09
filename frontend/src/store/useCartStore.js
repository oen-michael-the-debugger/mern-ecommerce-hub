import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCartStore = create(
  persist(
    (set, get) => ({
      cartItems: [],
      isCartOpen: false,

      toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),

      addToCart: (product) => {
        const { cartItems } = get();
        const existingItem = cartItems.find((item) => item._id === product._id);
        if (existingItem) {
          set({
            cartItems: cartItems.map((item) =>
              item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item
            ),
          });
        } else {
          set({ cartItems: [...cartItems, { ...product, quantity: 1 }] });
        }
      },

      removeFromCart: (productId) =>
        set((state) => ({ cartItems: state.cartItems.filter((item) => item._id !== productId) })),

      updateQuantity: (productId, qty) =>
        set((state) => ({
          cartItems: state.cartItems.map((item) =>
            item._id === productId ? { ...item, quantity: Math.max(1, qty) } : item
          ),
        })),

      getTotal: () => {
        const { cartItems } = get();
        return cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
      },

      clearCart: () => set({ cartItems: [] }),
    }),
    { name: 'electrohub-cart' }
  )
);