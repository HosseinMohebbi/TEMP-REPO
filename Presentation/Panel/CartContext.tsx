"use client";

import {
  createContext,
  useMemo,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";

export type PanelCartItem = {
  id: number | string;
  [key: string]: unknown;
};

type CartContextValue = {
  propleGroupId: number | null;
  setPropleGroupId: Dispatch<SetStateAction<number | null>>;
  cartItems: PanelCartItem[];
  addToCart: (item: PanelCartItem) => void;
  removeFromCart: (itemId: PanelCartItem["id"]) => void;
  clearCart: () => void;
};

export const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [propleGroupId, setPropleGroupId] = useState<number | null>(null);
  const [cartItems, setCartItems] = useState<PanelCartItem[]>([]);

  const addToCart = (item: PanelCartItem) => {
    setCartItems((prev) => [...prev, item]);
  };

  const removeFromCart = (itemId: PanelCartItem["id"]) => {
    setCartItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const value = useMemo<CartContextValue>(
    () => ({
      propleGroupId,
      setPropleGroupId,
      cartItems,
      addToCart,
      removeFromCart,
      clearCart,
    }),
    [propleGroupId, cartItems],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
