"use client";

import {
  createContext,
  useCallback,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type {
  CartContextValue,
  CartLineItem,
  CartLineKey,
  CreateOrderCartData,
} from "@/Domain/CartContext";

const EMPTY_CART: CreateOrderCartData = {
  peopleGroupId: null,
  items: [],
};

export const CartReactContext = createContext<CartContextValue | null>(null);

type CartProviderProps = {
  children: ReactNode;
  initialPeopleGroupId?: number | null;
};

function toPositiveInt(value: unknown, fallback = 0): number {
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    return fallback;
  }
  return Math.floor(parsed);
}

function toNonNegativeInt(value: unknown, fallback = 0): number {
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed < 0) {
    return fallback;
  }
  return Math.floor(parsed);
}

function toNonNegativeNumber(value: unknown, fallback = 0): number {
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed < 0) {
    return fallback;
  }
  return parsed;
}

function sameLine(a: CartLineKey, b: CartLineKey): boolean {
  return (
    a.productId === b.productId &&
    a.providerId === b.providerId &&
    a.colorId === b.colorId &&
    a.sizeUnitId === b.sizeUnitId
  );
}

function normalizeLine(item: CartLineItem): CartLineItem | null {
  const productId = toPositiveInt(item.productId);
  const providerId = toPositiveInt(item.providerId);
  const count = toPositiveInt(item.count);
  const colorId = toPositiveInt(item.colorId);
  const sizeUnitId = toNonNegativeInt(item.sizeUnitId);

  if (productId <= 0 || providerId <= 0 || count <= 0 || colorId <= 0) {
    return null;
  }

  return {
    productId,
    providerId,
    count,
    colorId,
    sizeUnitId,
    name: item.name?.trim() || "",
    providerName: item.providerName?.trim() || "",
    imageFileId: toPositiveInt(item.imageFileId, 0) || null,
    unitCount: toPositiveInt(item.unitCount, 1),
    size: item.size?.trim() || "—",
    color: item.color?.trim() || "—",
    brand: item.brand?.trim() || "—",
    model: item.model?.trim() || "—",
    material: item.material?.trim() || "—",
    singlePrice: toNonNegativeNumber(item.singlePrice),
    walletAvailable: toNonNegativeNumber(item.walletAvailable),
    userBill: toNonNegativeNumber(item.userBill),
    serviceGroupCost: toNonNegativeNumber(item.serviceGroupCost),
  };
}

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
      peopleGroupId:
        peopleGroupId == null ? null : toPositiveInt(peopleGroupId, 0) || null,
    }));
  }, []);

  const addToCart = useCallback((item: CartLineItem) => {
    const nextItem = normalizeLine(item);
    if (!nextItem) {
      return;
    }

    setCart((previous) => {
      const existingIndex = previous.items.findIndex((entry) =>
        sameLine(entry, nextItem),
      );

      if (existingIndex < 0) {
        return {
          ...previous,
          items: [...previous.items, nextItem],
        };
      }

      const items = previous.items.map((entry, index) =>
        index === existingIndex
          ? {
              ...entry,
              ...nextItem,
              count: entry.count + nextItem.count,
            }
          : entry,
      );

      return {
        ...previous,
        items,
      };
    });
  }, []);

  const removeFromCart = useCallback((key: CartLineKey) => {
    const safeKey: CartLineKey = {
      productId: toPositiveInt(key.productId),
      providerId: toPositiveInt(key.providerId),
      colorId: toPositiveInt(key.colorId),
      sizeUnitId: toNonNegativeInt(key.sizeUnitId),
    };

    setCart((previous) => ({
      ...previous,
      items: previous.items.filter((item) => !sameLine(item, safeKey)),
    }));
  }, []);

  const updateItemCount = useCallback(
    (key: CartLineKey, count: number) => {
      const safeCount = toPositiveInt(count, 0);
      if (safeCount <= 0) {
        removeFromCart(key);
        return;
      }

      const safeKey: CartLineKey = {
        productId: toPositiveInt(key.productId),
        providerId: toPositiveInt(key.providerId),
        colorId: toPositiveInt(key.colorId),
        sizeUnitId: toNonNegativeInt(key.sizeUnitId),
      };

      setCart((previous) => ({
        ...previous,
        items: previous.items.map((item) =>
          sameLine(item, safeKey) ? { ...item, count: safeCount } : item,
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
        colorId: item.colorId,
        sizeUnitId: item.sizeUnitId,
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

  return (
    <CartReactContext.Provider value={value}>
      {children}
    </CartReactContext.Provider>
  );
}
