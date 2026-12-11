import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Product = { id: string; name: string; price: number };
export type CartItem = Product & { quantity: number };

type CartStore = {
    items: CartItem[];
    add: (product: Product) => void;
    setQuantity: (id: string, quantity: number) => void;
    clear: () => void;
};

const useCartStore = create<CartStore>()(
    persist(
        (set) => ({
            items: [],
            add: ({ id, name, price }) =>
                set((state) => ({
                    items: state.items.some((item) => item.id === id)
                        ? state.items.map((item) => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item))
                        : [...state.items, { id, name, price, quantity: 1 }],
                })),
            setQuantity: (id, quantity) =>
                set((state) => ({
                    items:
                        quantity <= 0
                            ? state.items.filter((item) => item.id !== id)
                            : state.items.map((item) => (item.id === id ? { ...item, quantity } : item)),
                })),
            clear: () => set({ items: [] }),
        }),
        { name: "coffee-cart", skipHydration: true },
    ),
);

export default useCartStore;
