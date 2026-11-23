"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type {
  CartContextValue,
  CreateOrderCartData,
  CreateOrderCartItem,
} from "@/Domain/CartContext";

const EMPTY_CART: CreateOrderCartData = {
  peopleGroupId: null,
  items: [],
};

const CartContext = createContext<CartContextValue | null>(null);

type CartProviderProps = {
  children: ReactNode;
  initialPeopleGroupId?: number | null;
};

export function CartProvider({
  children,
  initialPeopleGroupId = null,
}: CartProviderProps) {
  const [cart, setCart] = useState<CreateOrderCartData>({
    ...EMPTY_CART,
    peopleGroupId: initialPeopleGroupId,
  });

  const setPeopleGroupId = useCallback((peopleGroupId: number | null) => {
    setCart((previous) => ({
      ...previous,
      peopleGroupId,
    }));
  }, []);

  const addToCart = useCallback((item: CreateOrderCartItem) => {
    if (
      !Number.isFinite(item.productId) ||
      item.productId <= 0 ||
      !Number.isFinite(item.providerId) ||
      item.providerId <= 0 ||
      !Number.isFinite(item.count) ||
      item.count <= 0
    ) {
      return;
    }

    setCart((previous) => {
      const existingIndex = previous.items.findIndex(
        (entry) =>
          entry.productId === item.productId &&
          entry.providerId === item.providerId,
      );

      if (existingIndex < 0) {
        return {
          ...previous,
          items: [...previous.items, item],
        };
      }

      const items = previous.items.map((entry, index) =>
        index === existingIndex
          ? {
              ...entry,
              count: entry.count + item.count,
            }
          : entry,
      );

      return {
        ...previous,
        items,
      };
    });
  }, []);

  const removeFromCart = useCallback(
    (productId: number, providerId: number) => {
      setCart((previous) => ({
        ...previous,
        items: previous.items.filter(
          (item) =>
            !(item.productId === productId && item.providerId === providerId),
        ),
      }));
    },
    [],
  );

  const updateItemCount = useCallback(
    (productId: number, providerId: number, count: number) => {
      if (!Number.isFinite(count) || count <= 0) {
        removeFromCart(productId, providerId);
        return;
      }

      setCart((previous) => ({
        ...previous,
        items: previous.items.map((item) =>
          item.productId === productId && item.providerId === providerId
            ? { ...item, count }
            : item,
        ),
      }));
    },
    [removeFromCart],
  );

  const clearCart = useCallback(() => {
    setCart((previous) => ({
      ...previous,
      items: [],
    }));
  }, []);

  const getCreateOrderPayload = useCallback(() => {
    if (
      cart.peopleGroupId == null ||
      cart.peopleGroupId <= 0 ||
      cart.items.length === 0
    ) {
      return null;
    }

    return {
      peopleGroupId: cart.peopleGroupId,
      items: cart.items.map((item) => ({
        productId: item.productId,
        providerId: item.providerId,
        count: item.count,
      })),
    };
  }, [cart]);

  const value = useMemo<CartContextValue>(
    () => ({
      cart,
      setPeopleGroupId,
      addToCart,
      removeFromCart,
      updateItemCount,
      clearCart,
      getCreateOrderPayload,
    }),
    [
      cart,
      setPeopleGroupId,
      addToCart,
      removeFromCart,
      updateItemCount,
      clearCart,
      getCreateOrderPayload,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart باید داخل CartProvider استفاده شود.");
  }

  return context;
}
