"use client";

import type { ReactNode } from "react";
import { CartProvider } from "@/Presentation/Panel/CartProvider";

type PanelProvidersProps = {
  children: ReactNode;
};

export default function PanelProviders({ children }: PanelProvidersProps) {
  return <CartProvider>{children}</CartProvider>;
}
