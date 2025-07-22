import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

const useCart = create(
  persist(
    (set, get) => ({
      items: [],
      total: 0,

      addToCart: (product, quantity = 1) => {
        set((state) => {
          const existingItem = state.items.find(item => item.id === product.id);
          
          if (existingItem) {
            // Update quantity if item already exists
            const updatedItems = state.items.map(item =>
              item.id === product.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
            );
            return {
              items: updatedItems,
              total: updatedItems.reduce((sum, item) => sum + (parseFloat(item.price.replace('$', '')) * item.quantity), 0)
            };
          } else {
            // Add new item
            const newItem = { ...product, quantity };
            const updatedItems = [...state.items, newItem];
            return {
              items: updatedItems,
              total: updatedItems.reduce((sum, item) => sum + (parseFloat(item.price.replace('$', '')) * item.quantity), 0)
            };
          }
        });
      },

      removeFromCart: (productId) => {
        set((state) => {
          const updatedItems = state.items.filter(item => item.id !== productId);
          return {
            items: updatedItems,
            total: updatedItems.reduce((sum, item) => sum + (parseFloat(item.price.replace('$', '')) * item.quantity), 0)
          };
        });
      },

      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(productId);
          return;
        }

        set((state) => {
          const updatedItems = state.items.map(item =>
            item.id === productId
              ? { ...item, quantity }
              : item
          );
          return {
            items: updatedItems,
            total: updatedItems.reduce((sum, item) => sum + (parseFloat(item.price.replace('$', '')) * item.quantity), 0)
          };
        });
      },

      clearCart: () => {
        set({ items: [], total: 0 });
      },

      getCartItemCount: () => {
        return get().items.reduce((sum, item) => sum + item.quantity, 0);
      },
    }),
    {
      name: "cuffino-cart",
      storage: typeof window !== 'undefined' 
        ? createJSONStorage(() => localStorage)
        : undefined,
    }
  )
);

export default useCart; 