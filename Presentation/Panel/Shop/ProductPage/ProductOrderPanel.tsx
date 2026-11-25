"use client";

import { useEffect, useState, type ReactNode } from "react";
import { GetProductAllColorsAndSizesService } from "@/Application/Products/Services/GetProductAllColorsAndSizesService";
import { GetProductAvailableCountBySizeColorProviderService } from "@/Application/Products/Services/GetProductAvailableCountBySizeColorProviderService";
import type { GetProductProvidersItemServiceOutputDTO } from "@/Application/Products/DTOs/Output/GetProductProvidersServiceOutputDTO";
import type { CreateOrderCartItem } from "@/Domain/CartContext";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import PricingContainer from "./PricingContainer";
import ProductOptions from "./ProductOptions";
import ProvidersContainer from "./ProvidersContainer";

type SelectedProvider = GetProductProvidersItemServiceOutputDTO & {
  Name: string;
};

export type ProductOrderPanelColorOption = {
  id: number;
  name: string;
  count: number;
  sizes: Array<{ id: number; name: string; count: number }>;
};

export type ProductOrderPanelProductInfo = {
  name: string;
  imageFileId: number | null;
  unitCount: number;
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
  children,
  className = "",
}: ProductOrderPanelProps) => {
  const [selected, setSelected] = useState<SelectedProvider | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [colors, setColors] = useState<ProductOrderPanelColorOption[]>([]);
  const [colorsError, setColorsError] = useState<string | null>(null);
  const [isLoadingColors, setIsLoadingColors] = useState(false);
  const [selectedColorId, setSelectedColorId] = useState(0);
  const [selectedSizeUnitId, setSelectedSizeUnitId] = useState(0);
  const [maxAvailable, setMaxAvailable] = useState<number | null>(null);
  const [isLoadingAvailable, setIsLoadingAvailable] = useState(false);

  const selectedProviderId = Number(selected?.Id);
  const hasProvider =
    Number.isFinite(selectedProviderId) && selectedProviderId > 0;

  useEffect(() => {
    if (!hasProvider) {
      return;
    }

    let cancelled = false;

    const loadColors = async () => {
      await Promise.resolve();
      if (cancelled) {
        return;
      }

      setIsLoadingColors(true);
      setColorsError(null);
      setColors([]);
      setSelectedColorId(0);
      setSelectedSizeUnitId(0);
      setMaxAvailable(null);

      try {
        const result = await new GetProductAllColorsAndSizesService(
          new HttpClient(),
        ).GetAllColorsAndSizes({
          ProductId: productId,
          ProviderId: selectedProviderId,
        });

        if (cancelled) {
          return;
        }

        const mapped = (result.Colors ?? [])
          .filter((color) => Number.isFinite(color.Id) && color.Id > 0)
          .map((color) => ({
            id: color.Id,
            name: color.Name?.trim() || `رنگ ${color.Id}`,
            count: color.Count ?? 0,
            sizes: (color.Sizes ?? [])
              .filter((size) => Number.isFinite(size.Id) && size.Id > 0)
              .map((size) => ({
                id: size.Id,
                name: size.Name?.trim() || `سایز ${size.Id}`,
                count: size.Count ?? 0,
              })),
          }));

        setColors(mapped);
        setSelectedColorId(mapped[0]?.id ?? 0);
        setSelectedSizeUnitId(mapped[0]?.sizes[0]?.id ?? 0);
      } catch (loadError) {
        if (cancelled) {
          return;
        }

        setColors([]);
        setColorsError(
          loadError instanceof Error
            ? loadError.message
            : "بارگذاری رنگ و سایز ناموفق بود.",
        );
      } finally {
        if (!cancelled) {
          setIsLoadingColors(false);
        }
      }
    };

    void loadColors();

    return () => {
      cancelled = true;
    };
  }, [productId, selectedProviderId, hasProvider]);

  const selectedColor =
    colors.find((color) => color.id === selectedColorId) ?? colors[0] ?? null;
  const sizes = selectedColor?.sizes ?? [];
  const resolvedColorId = selectedColor?.id ?? 0;
  const selectedSize =
    sizes.find((size) => size.id === selectedSizeUnitId) ?? sizes[0] ?? null;
  const resolvedSizeUnitId = selectedSize?.id ?? 0;
  const canLoadAvailable =
    hasProvider && resolvedColorId > 0 && resolvedSizeUnitId > 0;

  useEffect(() => {
    if (!canLoadAvailable) {
      return;
    }

    let cancelled = false;

    const loadAvailable = async () => {
      await Promise.resolve();
      if (cancelled) {
        return;
      }

      setIsLoadingAvailable(true);

      try {
        const result =
          await new GetProductAvailableCountBySizeColorProviderService(
            new HttpClient(),
          ).GetAvailableCount({
            ProductId: productId,
            ColorId: resolvedColorId,
            SizeUnitId: resolvedSizeUnitId,
            ProviderId: selectedProviderId,
          });

        if (cancelled) {
          return;
        }

        const providerMax = Number(selected?.MaxOrdersCount);
        const apiMax = Math.max(0, result.MaxAvailable);
        const nextMax = Number.isFinite(providerMax)
          ? Math.min(apiMax, Math.max(0, providerMax))
          : apiMax;

        setMaxAvailable(nextMax);
        setQuantity((current) => {
          if (!Number.isFinite(current) || current <= 0) {
            return nextMax > 0 ? 1 : 0;
          }
          return Math.min(current, nextMax);
        });
      } catch {
        if (cancelled) {
          return;
        }

        const sizeCount = selectedSize?.count ?? 0;
        const providerMax = Number(selected?.MaxOrdersCount);
        const fallback = Number.isFinite(providerMax)
          ? Math.min(sizeCount, Math.max(0, providerMax))
          : sizeCount;

        setMaxAvailable(Math.max(0, fallback));
        setQuantity((current) => {
          if (!Number.isFinite(current) || current <= 0) {
            return fallback > 0 ? 1 : 0;
          }
          return Math.min(current, fallback);
        });
      } finally {
        if (!cancelled) {
          setIsLoadingAvailable(false);
        }
      }
    };

    void loadAvailable();

    return () => {
      cancelled = true;
    };
  }, [
    productId,
    selectedProviderId,
    resolvedColorId,
    resolvedSizeUnitId,
    selected?.MaxOrdersCount,
    selectedSize?.count,
    canLoadAvailable,
  ]);

  const handleProviderSelect = (
    _index: number,
    provider: SelectedProvider,
  ) => {
    setSelected(provider);
    setColors([]);
    setColorsError(null);
    setIsLoadingColors(true);
    setSelectedColorId(0);
    setSelectedSizeUnitId(0);
    setMaxAvailable(null);
    setIsLoadingAvailable(false);
    setQuantity(1);
  };

  const handleColorChange = (colorId: number) => {
    setSelectedColorId(colorId);
    const nextSizes =
      colors.find((color) => color.id === colorId)?.sizes ?? [];
    setSelectedSizeUnitId(nextSizes[0]?.id ?? 0);
    setMaxAvailable(null);
  };

  const handleSizeChange = (sizeUnitId: number) => {
    setSelectedSizeUnitId(sizeUnitId);
    setMaxAvailable(null);
  };

  const handleQuantityChange = (next: number) => {
    if (!Number.isFinite(next) || next <= 0) {
      setQuantity(0);
      return;
    }

    if (maxAvailable != null) {
      setQuantity(Math.min(Math.floor(next), Math.max(0, maxAvailable)));
      return;
    }

    setQuantity(Math.floor(next));
  };

  const canAddToCart =
    selected != null &&
    hasProvider &&
    resolvedColorId > 0 &&
    resolvedSizeUnitId > 0 &&
    quantity > 0 &&
    maxAvailable != null &&
    maxAvailable > 0 &&
    quantity <= maxAvailable &&
    !isLoadingAvailable;

  const singlePrice = selected
    ? selected.AvailableBalance + selected.ApplicantPrice
    : 0;

  const addToCartItem: CreateOrderCartItem = {
    productId: Number(productId),
    providerId: hasProvider ? selectedProviderId : 0,
    count: quantity,
    colorId: resolvedColorId,
    sizeUnitId: resolvedSizeUnitId,
  };

  return (
    <div
      className={`grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(17.5rem,22rem)] ${className}`}
    >
      <div className="min-w-0 space-y-5">
        {children}
        <ProvidersContainer
          productId={productId}
          onSelect={handleProviderSelect}
        />
        {selected == null ? (
          <section className="rounded-3xl border border-border bg-white p-4 shadow-sm sm:p-5">
            <p className="text-sm text-muted">
              لطفا تامین کننده مورد نظر خود را انتخاب کنید
            </p>
          </section>
        ) : isLoadingColors ? (
          <section className="rounded-3xl border border-border bg-white p-4 shadow-sm sm:p-5">
            <div className="h-24 animate-pulse rounded-2xl bg-surface" />
          </section>
        ) : colorsError ? (
          <section className="rounded-3xl border border-border bg-white p-4 shadow-sm sm:p-5">
            <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
              {colorsError}
            </p>
          </section>
        ) : (
          <ProductOptions
            colors={colors}
            sizes={sizes}
            selectedColorId={resolvedColorId}
            selectedSizeUnitId={resolvedSizeUnitId}
            onColorChange={handleColorChange}
            onSizeChange={handleSizeChange}
          />
        )}
      </div>

      <aside className="lg:sticky lg:top-4 lg:self-start">
        <PricingContainer
          addToCartDisabled={!canAddToCart}
          addToCartItem={addToCartItem}
          max={maxAvailable ?? 0}
          pricing={{
            provider: {
              id: hasProvider ? selectedProviderId : 0,
              name: selected?.Name ?? "—",
            },
            groupName,
            colorName: selectedColor?.name,
            sizeName: selectedSize?.name,
            quantity,
            onQuantityChange: handleQuantityChange,
            maxAvailable,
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
