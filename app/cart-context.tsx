"use client";

import { createContext, useContext, useState } from "react";

type Item = {
  id: string;
  name: string;
  price: number;
  imageUrl?: string | null;
  qty: number;
};

type CartType = {
  items: Item[];
  currentStore: string | null;
  addItem: (storeId: string, item: Item) => void;
  increase: (id: string) => void;
  decrease: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Item[]>([]);
  const [currentStore, setCurrentStore] = useState<string | null>(null);

  const addItem = (storeId: string, newItem: Item) => {
    setItems((prev) => {
      if (currentStore && currentStore !== storeId) {
        setCurrentStore(storeId);
        return [{ ...newItem, qty: 1 }];
      }

      setCurrentStore(storeId);

      const exist = prev.find((i) => i.id === newItem.id);

      if (exist) {
        return prev.map((i) =>
          i.id === newItem.id ? { ...i, qty: i.qty + 1 } : i
        );
      }

      return [...prev, { ...newItem, qty: 1 }];
    });
  };

  const increase = (id: string) => {
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i))
    );
  };

  const decrease = (id: string) => {
    setItems((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty - 1 } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const remove = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const clear = () => {
    setItems([]);
    setCurrentStore(null);
  };

  return (
    <CartContext.Provider
      value={{ items, addItem, increase, decrease, remove, clear, currentStore }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("Cart not found");
  return ctx;
}