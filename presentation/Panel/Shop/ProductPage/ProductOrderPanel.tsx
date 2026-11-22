"use client";

import { useState, type ReactNode } from "react";
import type { GetProductProvidersItemServiceOutputDTO } from "@/Application/Products/DTOs/Output/GetProductProvidersServiceOutputDTO";
import PricingContainer from "./PricingContainer";
import ProvidersContainer from "./ProvidersContainer";

type SelectedProvider = GetProductProvidersItemServiceOutputDTO & {
  Name: string;
};

export type ProductOrderPanelProps = {
  productId: number;
  serviceGroupCost?: number;
  orderCount?: number;
  groupName?: string;
  children: ReactNode;
  className?: string;
};

const ProductOrderPanel = ({
  productId,
  serviceGroupCost = 0,
  orderCount = 1,
  groupName,
  children,
  className = "",
}: ProductOrderPanelProps) => {
  const [selected, setSelected] = useState<SelectedProvider | null>(null);

  return (
    <div
      className={`grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(17.5rem,22rem)] ${className}`}
    >
      <div className="min-w-0 space-y-5">
        {children}
        <ProvidersContainer
          productId={productId}
          onSelect={(_index, provider) => {
            setSelected(provider);
          }}
        />
      </div>

      <aside className="lg:sticky lg:top-4 lg:self-start">
        <PricingContainer
          addToCartDisabled={!selected}
          pricing={{
            provider: {
              id: 0,
              name: selected?.Name ?? "—",
            },
            groupName,
            orderCount,
            selectedItemsCount: orderCount,
            productPrice: selected
              ? selected.AvailableBalance + selected.ApplicantPrice
              : 0,
            groupWalletBalance: selected?.AvailableBalance ?? 0,
            applicantPayable: selected?.ApplicantPrice ?? 0,
            serviceGroupCost,
          }}
        />
      </aside>
    </div>
  );
};

export default ProductOrderPanel;
