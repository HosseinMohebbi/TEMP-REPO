"use client";

import { useState, type ReactNode } from "react";
import type { GetProductProvidersItemServiceOutputDTO } from "@/Application/Products/DTOs/Output/GetProductProvidersServiceOutputDTO";
import type { CartLineItem } from "@/Domain/CartContext";
import PricingContainer from "./PricingContainer";
import ProvidersContainer from "./ProvidersContainer";

type SelectedProvider = GetProductProvidersItemServiceOutputDTO & {
  Name: string;
};

export type ProductOrderPanelProductInfo = {
  name: string;
  imageFileId: number | null;
  unitCount: number;
  size: string;
  color: string;
  brand: string;
  model: string;
  material: string;
};

export type ProductOrderPanelProps = {
  productId: number;
  serviceGroupCost?: number;
  groupName?: string;
  productInfo?: ProductOrderPanelProductInfo;
  children: ReactNode;
  className?: string;
};

const ProductOrderPanel = ({
  productId,
  serviceGroupCost = 0,
  groupName,
  productInfo,
  children,
  className = "",
}: ProductOrderPanelProps) => {
  const [selected, setSelected] = useState<SelectedProvider | null>(null);
  const [quantity, setQuantity] = useState(1);

  const selectedProviderId = Number(selected?.Id);
  const canAddToCart =
    selected != null &&
    Number.isFinite(selectedProviderId) &&
    selectedProviderId > 0 &&
    quantity > 0;

  const singlePrice = selected
    ? selected.AvailableBalance + selected.ApplicantPrice
    : 0;

  const cartItem: CartLineItem = {
    productId: Number(productId),
    providerId: Number.isFinite(selectedProviderId) ? selectedProviderId : 0,
    count: quantity,
    name: productInfo?.name ?? "",
    providerName: selected?.Name ?? "",
    imageFileId: productInfo?.imageFileId ?? null,
    unitCount: productInfo?.unitCount ?? 1,
    size: productInfo?.size ?? "—",
    color: productInfo?.color ?? "—",
    brand: productInfo?.brand ?? "—",
    model: productInfo?.model ?? "—",
    material: productInfo?.material ?? "—",
    singlePrice,
    walletAvailable: selected?.AvailableBalance ?? 0,
    userBill: selected?.ApplicantPrice ?? 0,
    serviceGroupCost,
  };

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
          addToCartDisabled={!canAddToCart}
          cartItem={cartItem}
          pricing={{
            provider: {
              id: Number.isFinite(selectedProviderId) ? selectedProviderId : 0,
              name: selected?.Name ?? "—",
            },
            groupName,
            quantity,
            onQuantityChange: setQuantity,
            productPrice: singlePrice,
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
