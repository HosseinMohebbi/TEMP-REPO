"use client";

import {
  createContext,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { ClearCartService } from "@/Application/Carts/Services/ClearCartService";
import { CreateCartItemService } from "@/Application/Carts/Services/CreateCartItemService";
import { IncreaseCartItemService } from "@/Application/Carts/Services/IncreaseCartItemService";
import { ReduceCartItemService } from "@/Application/Carts/Services/ReduceCartItemService";
import { RemoveCartItemService } from "@/Application/Carts/Services/RemoveCartItemService";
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

const CART_STORAGE_KEY = "beresan.panel.cart";

export const CartReactContext = createContext<CartContextValue | null>(null);

let cartSnapshot: CartContextPayload = EMPTY_CART;
let cartSnapshotReady = false;
const cartListeners = new Set<() => void>();

function sameLine(a: CreateOrderCartItem, b: CreateOrderCartItem): boolean {
  return (
    a.productId === b.productId &&
    a.providerId === b.providerId &&
    a.colorId === b.colorId &&
    a.sizeUnitId === b.sizeUnitId
  );
}

function findLine(
  items: CreateOrderCartItem[],
  item: CreateOrderCartItem,
): CreateOrderCartItem | undefined {
  if (item.cartItemId != null && item.cartItemId > 0) {
    const byId = items.find((entry) => entry.cartItemId === item.cartItemId);
    if (byId) {
      return byId;
    }
  }

  return items.find((entry) => sameLine(entry, item));
}

function requireCartItemId(item: CreateOrderCartItem | undefined): number {
  const cartItemId = Number(item?.cartItemId);
  if (!Number.isFinite(cartItemId) || cartItemId <= 0) {
    throw new Error("شناسه آیتم سبد نامعتبر است.");
  }
  return cartItemId;
}

function readStoredCart(): CartContextPayload {
  if (typeof window === "undefined") {
    return EMPTY_CART;
  }

  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) {
      return EMPTY_CART;
    }

    const parsed = JSON.parse(raw) as CartContextPayload;
    const items = Array.isArray(parsed?.items)
      ? parsed.items
          .map((item) => ({
            cartItemId: Number(item.cartItemId),
            productId: Number(item.productId),
            providerId: Number(item.providerId),
            count: Math.floor(Number(item.count)),
            colorId: Number(item.colorId),
            sizeUnitId: Number(item.sizeUnitId),
            needyPersonIds: Array.isArray(item.needyPersonIds)
              ? item.needyPersonIds.map(Number).filter((id) => id > 0)
              : undefined,
          }))
          .filter(
            (item) =>
              Number.isFinite(item.cartItemId) &&
              item.cartItemId > 0 &&
              Number.isFinite(item.productId) &&
              item.productId > 0 &&
              Number.isFinite(item.providerId) &&
              item.providerId > 0 &&
              Number.isFinite(item.count) &&
              item.count > 0 &&
              Number.isFinite(item.colorId) &&
              item.colorId > 0 &&
              Number.isFinite(item.sizeUnitId) &&
              item.sizeUnitId >= 0,
          )
      : [];

    return { providers: [], items };
  } catch {
    return EMPTY_CART;
  }
}

function writeStoredCart(cart: CartContextPayload) {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch {
    // Ignore quota / private-mode storage failures.
  }
}

function getCartSnapshot(): CartContextPayload {
  if (!cartSnapshotReady && typeof window !== "undefined") {
    cartSnapshot = readStoredCart();
    cartSnapshotReady = true;
  }

  return cartSnapshot;
}

function getServerCartSnapshot(): CartContextPayload {
  return EMPTY_CART;
}

function subscribeCart(listener: () => void) {
  cartListeners.add(listener);
  return () => {
    cartListeners.delete(listener);
  };
}

function saveCart(nextCart: CartContextPayload) {
  cartSnapshot = nextCart;
  cartSnapshotReady = true;
  writeStoredCart(nextCart);
  cartListeners.forEach((listener) => listener());
}

function upsertItem(
  items: CreateOrderCartItem[],
  nextItem: CreateOrderCartItem,
): CreateOrderCartItem[] {
  const index = items.findIndex((entry) => sameLine(entry, nextItem));
  if (index < 0) {
    return [...items, nextItem];
  }

  return items.map((entry, i) => (i === index ? { ...entry, ...nextItem } : entry));
}

export function CartProvider({ children }: { children: ReactNode }) {
  const cart = useSyncExternalStore(
    subscribeCart,
    getCartSnapshot,
    getServerCartSnapshot,
  );

  const addToCart = async (payload: AddToCartPayload) => {
    const nextItemsPayload = payload.items ?? [];
    if (nextItemsPayload.length === 0) {
      return;
    }

    const http = new HttpClient();
    const createCartItemService = new CreateCartItemService(http);
    const increaseCartItemService = new IncreaseCartItemService(http);
    const current = getCartSnapshot();
    let items = current.items;

    for (const item of nextItemsPayload) {
      const count = Math.floor(Number(item.count));
      const existing = findLine(items, item);

      if (existing?.cartItemId) {
        let nextCount = existing.count;
        for (let step = 0; step < count; step += 1) {
          const result = await increaseCartItemService.Increase(
            existing.cartItemId,
          );
          nextCount = result.Count;
        }

        items = upsertItem(items, {
          ...existing,
          count: nextCount,
          needyPersonIds: item.needyPersonIds ?? existing.needyPersonIds,
        });
        continue;
      }

      const result = await createCartItemService.CreateItem({
        ProductId: item.productId,
        ProviderId: item.providerId,
        ColorId: item.colorId,
        SizeUnitId: item.sizeUnitId,
        Count: count,
      });

      items = upsertItem(items, {
        cartItemId: result.ItemId,
        productId: item.productId,
        providerId: item.providerId,
        count: result.Count,
        colorId: item.colorId,
        sizeUnitId: item.sizeUnitId,
        needyPersonIds: item.needyPersonIds,
      });
    }

    saveCart({ ...current, items });
  };

  const removeFromCart = async (item: CreateOrderCartItem) => {
    const current = getCartSnapshot();
    const line = findLine(current.items, item);
    const cartItemId = requireCartItemId(line ?? item);

    await new RemoveCartItemService(new HttpClient()).Remove(cartItemId);

    saveCart({
      ...current,
      items: current.items.filter((entry) => entry.cartItemId !== cartItemId),
    });
  };

  const increaseItemCount = async (item: CreateOrderCartItem, count: number) => {
    const delta = Math.floor(Number(count));
    if (!Number.isFinite(delta) || delta <= 0) {
      return;
    }

    const current = getCartSnapshot();
    const line = findLine(current.items, item);
    const cartItemId = requireCartItemId(line ?? item);
    const increaseCartItemService = new IncreaseCartItemService(new HttpClient());

    let nextCount = line?.count ?? item.count;
    for (let step = 0; step < delta; step += 1) {
      const result = await increaseCartItemService.Increase(cartItemId);
      nextCount = result.Count;
    }

    saveCart({
      ...current,
      items: current.items.map((entry) =>
        entry.cartItemId === cartItemId ? { ...entry, count: nextCount } : entry,
      ),
    });
  };

  const decreaseItemCount = async (item: CreateOrderCartItem, count: number) => {
    const delta = Math.floor(Number(count));
    if (!Number.isFinite(delta) || delta <= 0) {
      return;
    }

    const current = getCartSnapshot();
    const line = findLine(current.items, item);
    const cartItemId = requireCartItemId(line ?? item);
    const reduceCartItemService = new ReduceCartItemService(new HttpClient());

    let nextCount = line?.count ?? item.count;
    let isRemoved = false;

    for (let step = 0; step < delta; step += 1) {
      const result = await reduceCartItemService.Reduce(cartItemId);
      nextCount = result.Count;
      isRemoved = result.IsRemoved;
      if (isRemoved) {
        break;
      }
    }

    saveCart({
      ...current,
      items: isRemoved
        ? current.items.filter((entry) => entry.cartItemId !== cartItemId)
        : current.items.map((entry) =>
            entry.cartItemId === cartItemId
              ? { ...entry, count: nextCount }
              : entry,
          ),
    });
  };

  const clearCart = async () => {
    try {
      await new ClearCartService(new HttpClient()).Clear();
    } catch (error) {
      const message = error instanceof Error ? error.message : "";
      if (!message.includes("یافت نشد") && !message.includes("فعال")) {
        throw error;
      }
    }

    saveCart(EMPTY_CART);
  };

  const value: CartContextValue = {
    cart,
    addToCart,
    removeFromCart,
    increaseItemCount,
    decreaseItemCount,
    clearCart,
    getCart: getCartSnapshot,
  };

  return (
    <CartReactContext.Provider value={value}>
      {children}
    </CartReactContext.Provider>
  );
}
