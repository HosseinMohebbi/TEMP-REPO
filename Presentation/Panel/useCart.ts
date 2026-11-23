"use client";

import { useContext } from "react";
import type { CartContextValue } from "@/Domain/CartContext";
import { CartReactContext } from "@/Presentation/Panel/CartProvider";

export function useCart(): CartContextValue {
  const context = useContext(CartReactContext);
  if (!context) {
    throw new Error("useCart باید داخل CartProvider استفاده شود.");
  }

  return context;
}
