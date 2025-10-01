import { create } from "zustand";

type CartItem = {
  id: string;
  name: string;
  price: number;
  size: string;
  quantity: number;
  image?: string;
};

type CartState = {
  items: CartItem[];
  addToCart: (item: Omit<CartItem, "quantity">) => void;
  removeFromCart: (id: string, size: string) => void;
  clearCart: () => void;
  increase: (id: string, size: string) => void;
  decrease: (id: string, size: string) => void;
  setQuantity: (id: string, size: string, quantity: number) => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
};

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  addToCart: (item: Omit<CartItem, "quantity">) => {
    const items = get().items;
    const existingItem = items.find(
      (i: CartItem) => i.id === item.id && i.size === item.size
    );
    if (existingItem) {
      set({
        items: items.map((i: CartItem) =>
          i.id === item.id && i.size === item.size
            ? { ...i, quantity: i.quantity + 1 }
            : i
        ),
      });
    } else {
      set({
        items: [...items, { ...item, quantity: 1 }],
      });
    }
  },
  removeFromCart: (id, size) => {
    set({
      items: get().items.filter(
        (item: CartItem) => !(item.id === id && item.size === size)
      ),
    });
  },
  clearCart: () => {
    set({ items: [] });
  },
  increase: (id, size) => {
    set({
      items: get().items.map((item: CartItem) =>
        item.id === id && item.size === size
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ),
    });
  },
  decrease: (id, size) => {
    const nextItems = get().items.flatMap((item: CartItem) => {
      if (item.id === id && item.size === size) {
        const nextQuantity = item.quantity - 1;
        if (nextQuantity <= 0) {
          return [];
        }
        return [{ ...item, quantity: nextQuantity }];
      }
      return [item];
    });
    set({ items: nextItems });
  },
  setQuantity: (id, size, quantity) => {
    if (quantity <= 0 || Number.isNaN(quantity)) {
      set({
        items: get().items.filter(
          (item: CartItem) => !(item.id === id && item.size === size)
        ),
      });
      return;
    }
    set({
      items: get().items.map((item: CartItem) =>
        item.id === id && item.size === size ? { ...item, quantity } : item
      ),
    });
  },
  getTotalItems: () => {
    return get().items.reduce((acc) => acc + 1, 0);
  },
  getTotalPrice: () => {
    return get().items.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    );
  },
}));
