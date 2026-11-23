"use client";

import type { ReactNode } from "react";
import { CartProvider } from "@/Presentation/Panel/CartContext";

type PanelProvidersProps = {
  children: ReactNode;
};

export default function PanelProviders({ children }: PanelProvidersProps) {
  return <CartProvider>{children}</CartProvider>;
}
