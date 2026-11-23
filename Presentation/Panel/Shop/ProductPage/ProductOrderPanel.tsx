"use client";

import { useState, type ReactNode } from "react";
import type { GetProductProvidersItemServiceOutputDTO } from "@/Application/Products/DTOs/Output/GetProductProvidersServiceOutputDTO";
import type { CartLineItem } from "@/Domain/CartContext";
import PricingContainer from "./PricingContainer";
import ProductOptions, { type ProductOptionItem } from "./ProductOptions";
import ProvidersContainer from "./ProvidersContainer";

type SelectedProvider = GetProductProvidersItemServiceOutputDTO & {
  Name: string;
};

export type ProductOrderPanelProductInfo = {
  name: string;
  imageFileId: number | null;
  unitCount: number;
  brand: string;
  model: string;
  material: string;
  colors: ProductOptionItem[];
  sizes: ProductOptionItem[];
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
  const colors = productInfo?.colors ?? [];
  const sizes = productInfo?.sizes ?? [];

  const [selected, setSelected] = useState<SelectedProvider | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedColorId, setSelectedColorId] = useState(
    colors[0]?.id ?? 0,
  );
  const [selectedSizeUnitId, setSelectedSizeUnitId] = useState(
    sizes[0]?.id ?? 0,
  );

  const selectedProviderId = Number(selected?.Id);
  const selectedColor =
    colors.find((color) => color.id === selectedColorId) ?? null;
  const selectedSize =
    sizes.find((size) => size.id === selectedSizeUnitId) ?? null;

  const canAddToCart =
    selected != null &&
    Number.isFinite(selectedProviderId) &&
    selectedProviderId > 0 &&
    selectedColorId > 0 &&
    quantity > 0;

  const singlePrice = selected
    ? selected.AvailableBalance + selected.ApplicantPrice
    : 0;

  const cartItem: CartLineItem = {
    productId: Number(productId),
    providerId: Number.isFinite(selectedProviderId) ? selectedProviderId : 0,
    count: quantity,
    colorId: selectedColorId,
    sizeUnitId: selectedSizeUnitId,
    name: productInfo?.name ?? "",
    providerName: selected?.Name ?? "",
    imageFileId: productInfo?.imageFileId ?? null,
    unitCount: productInfo?.unitCount ?? 1,
    size: selectedSize?.name ?? "—",
    color: selectedColor?.name ?? "—",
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
        <ProductOptions
          colors={colors}
          sizes={sizes}
          selectedColorId={selectedColorId}
          selectedSizeUnitId={selectedSizeUnitId}
          onColorChange={setSelectedColorId}
          onSizeChange={setSelectedSizeUnitId}
        />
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
