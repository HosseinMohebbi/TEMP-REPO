"use client";

import {
  createContext,
  useCallback,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type {
  AddToCartInput,
  CartContextPayload,
  CartContextValue,
  CartLineKey,
  CreateOrderCartItem,
} from "@/Domain/CartContext";

const EMPTY_CART: CartContextPayload = {
  providers: [],
  items: [],
};

export const CartReactContext = createContext<CartContextValue | null>(null);

type CartProviderProps = {
  children: ReactNode;
};

type ProviderMeta = {
  provider: string;
  maxCount: number;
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

function sameLine(a: CartLineKey, b: CartLineKey): boolean {
  return (
    a.productId === b.productId &&
    a.providerId === b.providerId &&
    a.colorId === b.colorId &&
    a.sizeUnitId === b.sizeUnitId
  );
}

function normalizeItem(item: CreateOrderCartItem): CreateOrderCartItem | null {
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
  };
}

function totalCountForProvider(
  items: CreateOrderCartItem[],
  providerId: number,
): number {
  return items.reduce(
    (sum, item) => (item.providerId === providerId ? sum + item.count : sum),
    0,
  );
}

function buildProvidersPayload(
  metaByProviderId: Map<number, ProviderMeta>,
  items: CreateOrderCartItem[],
): CartContextPayload["providers"] {
  const usedIds = new Set(items.map((item) => item.providerId));
  const providers: CartContextPayload["providers"] = [];

  for (const providerId of usedIds) {
    const meta = metaByProviderId.get(providerId);
    if (!meta) {
      continue;
    }
    providers.push({
      provider: meta.provider,
      maxCount: meta.maxCount,
    });
  }

  return providers;
}

export function CartProvider({ children }: CartProviderProps) {
  const [cart, setCart] = useState<CartContextPayload>(EMPTY_CART);
  const providerMetaByIdRef = useRef<Map<number, ProviderMeta>>(new Map());

  const addToCart = useCallback((input: AddToCartInput) => {
    const nextItem = normalizeItem(input.item);
    if (!nextItem) {
      return;
    }

    const providerLabel =
      input.provider?.trim() || String(nextItem.providerId);
    const maxCount = toPositiveInt(input.maxCount, 0);

    setCart((previous) => {
      const existingIndex = previous.items.findIndex((entry) =>
        sameLine(entry, nextItem),
      );

      const itemsWithoutCurrent =
        existingIndex < 0
          ? previous.items
          : previous.items.filter((_, index) => index !== existingIndex);

      const currentCount =
        existingIndex < 0 ? 0 : previous.items[existingIndex]?.count ?? 0;
      const desiredCount = currentCount + nextItem.count;
      const othersCount = totalCountForProvider(
        itemsWithoutCurrent,
        nextItem.providerId,
      );

      const allowedForProvider =
        maxCount > 0 ? Math.max(maxCount - othersCount, 0) : desiredCount;
      const nextCount = Math.min(desiredCount, allowedForProvider);

      if (nextCount <= 0) {
        return previous;
      }

      const nextItems =
        existingIndex < 0
          ? [...previous.items, { ...nextItem, count: nextCount }]
          : previous.items.map((entry, index) =>
              index === existingIndex ? { ...entry, count: nextCount } : entry,
            );

      const previousMeta = providerMetaByIdRef.current.get(
        nextItem.providerId,
      );
      const nextMaxCount =
        maxCount > 0
          ? maxCount
          : Math.max(previousMeta?.maxCount ?? 0, nextCount);

      providerMetaByIdRef.current.set(nextItem.providerId, {
        provider: providerLabel,
        maxCount: nextMaxCount,
      });

      return {
        providers: buildProvidersPayload(
          providerMetaByIdRef.current,
          nextItems,
        ),
        items: nextItems,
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

    setCart((previous) => {
      const items = previous.items.filter((item) => !sameLine(item, safeKey));
      const usedProviderIds = new Set(items.map((item) => item.providerId));

      for (const providerId of [
        ...providerMetaByIdRef.current.keys(),
      ]) {
        if (!usedProviderIds.has(providerId)) {
          providerMetaByIdRef.current.delete(providerId);
        }
      }

      return {
        providers: buildProvidersPayload(providerMetaByIdRef.current, items),
        items,
      };
    });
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

      setCart((previous) => {
        const maxCount =
          providerMetaByIdRef.current.get(safeKey.providerId)?.maxCount ?? 0;

        const othersCount = previous.items.reduce((sum, item) => {
          if (sameLine(item, safeKey)) {
            return sum;
          }
          if (item.providerId !== safeKey.providerId) {
            return sum;
          }
          return sum + item.count;
        }, 0);

        const allowed =
          maxCount > 0 ? Math.max(maxCount - othersCount, 0) : safeCount;
        const nextCount = Math.min(safeCount, allowed);
        if (nextCount <= 0) {
          return previous;
        }

        const items = previous.items.map((item) =>
          sameLine(item, safeKey) ? { ...item, count: nextCount } : item,
        );

        return {
          providers: buildProvidersPayload(
            providerMetaByIdRef.current,
            items,
          ),
          items,
        };
      });
    },
    [removeFromCart],
  );

  const clearCart = useCallback(() => {
    providerMetaByIdRef.current.clear();
    setCart(EMPTY_CART);
  }, []);

  const getCreateOrderPayload = useCallback(() => {
    if (cart.items.length === 0) {
      return null;
    }

    return {
      items: cart.items.map((item) => ({
        productId: item.productId,
        providerId: item.providerId,
        count: item.count,
        colorId: item.colorId,
        sizeUnitId: item.sizeUnitId,
      })),
    };
  }, [cart.items]);

  const getContextPayload = useCallback((): CartContextPayload => {
    return {
      providers: cart.providers.map((entry) => ({
        provider: entry.provider,
        maxCount: entry.maxCount,
      })),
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
      addToCart,
      removeFromCart,
      updateItemCount,
      clearCart,
      getCreateOrderPayload,
      getContextPayload,
    }),
    [
      cart,
      addToCart,
      removeFromCart,
      updateItemCount,
      clearCart,
      getCreateOrderPayload,
      getContextPayload,
    ],
  );

  return (
    <CartReactContext.Provider value={value}>
      {children}
    </CartReactContext.Provider>
  );
}
