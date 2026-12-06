"use client";

import {
  createContext,
  useCallback,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ValidateOrderService } from "@/Application/Orders/Services/ValidateOrderService";
import type {
  AddToCartPayload,
  CartContextPayload,
  CartContextValue,
  CreateOrderCartItem,
} from "@/Domain/CartContext";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";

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

async function assertCartValid(items: CreateOrderCartItem[]): Promise<void> {
  if (items.length === 0) {
    return;
  }

  const result = await new ValidateOrderService(
    new HttpClient(),
  ).ValidateOrder({
    Items: items.map((item) => ({
      ProductId: item.productId,
      ProviderId: item.providerId,
      Count: item.count,
      ColorId: item.colorId,
      SizeUnitId: item.sizeUnitId,
    })),
  });

  if (!result.IsValid) {
    throw new Error(
      result.Errors?.[0] ?? "سبد خرید معتبر نیست و تغییر اعمال نشد.",
    );
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartContextPayload>(EMPTY_CART);
  const cartRef = useRef(cart);
  cartRef.current = cart;

  const addToCart = useCallback(async (payload: AddToCartPayload) => {
    const nextItemsPayload = payload.items ?? [];
    if (nextItemsPayload.length === 0) {
      return;
    }

    const previous = cartRef.current;
    let items = previous.items;
    for (const item of nextItemsPayload) {
      items = mergeItem(items, item);
    }

    await assertCartValid(items);
    setCart({ ...previous, items });
  }, []);

  const removeFromCart = useCallback(async (item: CreateOrderCartItem) => {
    const previous = cartRef.current;
    const items = previous.items.filter((entry) => !sameLine(entry, item));

    await assertCartValid(items);
    setCart({ ...previous, items });
  }, []);

  const increaseItemCount = useCallback(
    async (item: CreateOrderCartItem, count: number) => {
      const delta = Math.floor(Number(count));
      if (!Number.isFinite(delta) || delta <= 0) {
        return;
      }

      const previous = cartRef.current;
      const items = previous.items.map((entry) =>
        sameLine(entry, item) ? { ...entry, count: entry.count + delta } : entry,
      );

      await assertCartValid(items);
      setCart({ ...previous, items });
    },
    [],
  );

  const decreaseItemCount = useCallback(
    async (item: CreateOrderCartItem, count: number) => {
      const delta = Math.floor(Number(count));
      if (!Number.isFinite(delta) || delta <= 0) {
        return;
      }

      const previous = cartRef.current;
      const items = previous.items
        .map((entry) =>
          sameLine(entry, item)
            ? { ...entry, count: entry.count - delta }
            : entry,
        )
        .filter((entry) => entry.count > 0);

      await assertCartValid(items);
      setCart({ ...previous, items });
    },
    [],
  );

  const clearCart = useCallback(() => {
    setCart(EMPTY_CART);
  }, []);

  const getCart = useCallback(() => cartRef.current, []);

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
