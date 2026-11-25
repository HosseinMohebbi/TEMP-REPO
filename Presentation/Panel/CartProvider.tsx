"use client";

import {
  createContext,
  useCallback,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type {
  AddToCartPayload,
  CartContextPayload,
  CartContextValue,
  CreateOrderCartItem,
} from "@/Domain/CartContext";

const EMPTY_CART: CartContextPayload = {
  providers: [],
  items: [],
};

export const CartReactContext = createContext<CartContextValue | null>(null);

function sameLine(a: CreateOrderCartItem, b: CreateOrderCartItem): boolean {
  return (
    a.productId === b.productId &&
    a.providerId === b.providerId &&
    a.colorId === b.colorId &&
    a.sizeUnitId === b.sizeUnitId
  );
}

function mergeItem(
  items: CreateOrderCartItem[],
  item: CreateOrderCartItem,
): CreateOrderCartItem[] {
  const index = items.findIndex((entry) => sameLine(entry, item));

  if (index < 0) {
    return [...items, item];
  }

  return items.map((entry, i) =>
    i === index ? { ...entry, count: entry.count + item.count } : entry,
  );
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartContextPayload>(EMPTY_CART);

  const addToCart = useCallback((payload: AddToCartPayload) => {
    const nextItems = payload.items ?? [];
    if (nextItems.length === 0) {
      return;
    }

    setCart((previous) => {
      let items = previous.items;
      for (const item of nextItems) {
        items = mergeItem(items, item);
      }
      return { ...previous, items };
    });
  }, []);

  const removeFromCart = useCallback((item: CreateOrderCartItem) => {
    setCart((previous) => ({
      ...previous,
      items: previous.items.filter((entry) => !sameLine(entry, item)),
    }));
  }, []);

  const increaseItemCount = useCallback(
    (item: CreateOrderCartItem, count: number) => {
      setCart((previous) => ({
        ...previous,
        items: previous.items.map((entry) =>
          sameLine(entry, item)
            ? { ...entry, count: entry.count + count }
            : entry,
        ),
      }));
    },
    [],
  );

  const decreaseItemCount = useCallback(
    (item: CreateOrderCartItem, count: number) => {
      setCart((previous) => ({
        ...previous,
        items: previous.items
          .map((entry) =>
            sameLine(entry, item)
              ? { ...entry, count: entry.count - count }
              : entry,
          )
          .filter((entry) => entry.count > 0),
      }));
    },
    [],
  );

  const clearCart = useCallback(() => {
    setCart(EMPTY_CART);
  }, []);

  const getCart = useCallback(() => cart, [cart]);

  const value = useMemo<CartContextValue>(
    () => ({
      cart,
      addToCart,
      removeFromCart,
      increaseItemCount,
      decreaseItemCount,
      clearCart,
      getCart,
    }),
    [
      cart,
      addToCart,
      removeFromCart,
      increaseItemCount,
      decreaseItemCount,
      clearCart,
      getCart,
    ],
  );

  return (
    <CartReactContext.Provider value={value}>
      {children}
    </CartReactContext.Provider>
  );
}
