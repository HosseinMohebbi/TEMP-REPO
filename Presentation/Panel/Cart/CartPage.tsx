"use client";

import { useEffect, useMemo, useState } from "react";
import { GetProductAllColorsAndSizesService } from "@/Application/Products/Services/GetProductAllColorsAndSizesService";
import { GetProductAvailableCountBySizeColorProviderService } from "@/Application/Products/Services/GetProductAvailableCountBySizeColorProviderService";
import { GetProductForShopService } from "@/Application/Products/Services/GetProductForShopService";
import { GetProductProvidersService } from "@/Application/Products/Services/GetProductProvidersService";
import { GetProductsPricesService } from "@/Application/Products/Services/GetProductsPricesService";
import type { CreateOrderCartItem } from "@/Domain/CartContext";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import type { CreateOrderOutputDTO } from "@/Application/Orders/DTOs/Outputs/CreateOrderOutputDTO";
import EmptyCart from "@/Presentation/Panel/Cart/EmptyCart";
import FinalizeOrderStep from "@/Presentation/Panel/Cart/FinalizeOrderStep";
import FinancialSection from "@/Presentation/Panel/Cart/FinancialSection";
import SelectedItemsList, {
  type CartItemDisplay,
} from "@/Presentation/Panel/Cart/SelectedItemsList";
import SuccessfullResult from "@/Presentation/Panel/Cart/SuccessfullResult";
import { useCart } from "@/Presentation/Panel/useCart";

type CartStep = "cart" | "finalize";

type ProductMeta = {
  name: string;
  imageFileId: number | null;
  serviceCost: number;
  colors: Map<number, string>;
  sizes: Map<number, string>;
  providers: Map<number, string>;
};

type PriceMeta = {
  ourPrice: number;
  realPrice: number;
};

function itemKey(item: CreateOrderCartItem): string {
  return `${item.productId}-${item.providerId}-${item.colorId}-${item.sizeUnitId}`;
}

export default function CartPage() {
  const { cart, increaseItemCount, decreaseItemCount, removeFromCart } =
    useCart();
  const items = cart.items;

  const [productMetaById, setProductMetaById] = useState<
    Map<number, ProductMeta>
  >(new Map());
  const [priceByProductId, setPriceByProductId] = useState<
    Map<number, PriceMeta>
  >(new Map());
  const [maxAvailableByKey, setMaxAvailableByKey] = useState<
    Map<string, number>
  >(new Map());
  const [pendingKeys, setPendingKeys] = useState<Set<string>>(new Set());
  const [step, setStep] = useState<CartStep>("cart");
  const [successResult, setSuccessResult] =
    useState<CreateOrderOutputDTO | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  useEffect(() => {
    if (items.length === 0) {
      setProductMetaById(new Map());
      setPriceByProductId(new Map());
      setMaxAvailableByKey(new Map());
      return;
    }

    let cancelled = false;
    const http = new HttpClient();
    const productIds = [...new Set(items.map((item) => item.productId))];

    const load = async () => {
      const providerIdsByProduct = new Map<number, number[]>();
      for (const item of items) {
        const current = providerIdsByProduct.get(item.productId) ?? [];
        if (!current.includes(item.providerId)) {
          current.push(item.providerId);
        }
        providerIdsByProduct.set(item.productId, current);
      }

      const [pricesResult, ...productResults] = await Promise.all([
        new GetProductsPricesService(http)
          .GetPrices({ ProductIds: productIds })
          .catch(() => ({ Items: [] })),
        ...productIds.map(async (productId) => {
          const providerIds = providerIdsByProduct.get(productId) ?? [];

          const [shop, providers, ...colorsAndSizesResults] = await Promise.all([
            new GetProductForShopService(http)
              .GetForShop({ ProductId: productId })
              .catch(() => null),
            new GetProductProvidersService(http)
              .GetProviders({ ProductId: productId })
              .catch(() => null),
            ...providerIds.map((providerId) =>
              new GetProductAllColorsAndSizesService(http)
                .GetAllColorsAndSizes({
                  ProductId: productId,
                  ProviderId: providerId,
                })
                .catch(() => null),
            ),
          ]);

          const colors = new Map<number, string>();
          const sizes = new Map<number, string>();

          for (const colorsAndSizes of colorsAndSizesResults) {
            for (const color of colorsAndSizes?.Colors ?? []) {
              colors.set(color.Id, color.Name);
              for (const size of color.Sizes ?? []) {
                sizes.set(size.Id, size.Name);
              }
            }
          }

          const providersMap = new Map<number, string>();
          for (const provider of providers?.Providers ?? []) {
            providersMap.set(provider.Id, provider.Name);
          }

          const mainImage =
            shop?.Images.find((image) => image.IsMain) ?? shop?.Images[0];

          return {
            productId,
            meta: {
              name: shop?.Name?.trim() || `کالا #${productId}`,
              imageFileId: mainImage?.FileId ?? null,
              serviceCost: shop?.ServiceCostGroup?.Price ?? 0,
              colors,
              sizes,
              providers: providersMap,
            } satisfies ProductMeta,
          };
        }),
      ]);

      if (cancelled) {
        return;
      }

      const nextProductMeta = new Map<number, ProductMeta>();
      for (const result of productResults) {
        nextProductMeta.set(result.productId, result.meta);
      }

      const nextPrices = new Map<number, PriceMeta>();
      for (const price of pricesResult.Items) {
        nextPrices.set(price.Id, {
          ourPrice: price.OurPrice,
          realPrice: price.RealPrice,
        });
      }

      setProductMetaById(nextProductMeta);
      setPriceByProductId(nextPrices);

      const availableService =
        new GetProductAvailableCountBySizeColorProviderService(http);
      const availableEntries = await Promise.all(
        items.map(async (item) => {
          try {
            const result = await availableService.GetAvailableCount({
              ProductId: item.productId,
              ColorId: item.colorId,
              SizeUnitId: item.sizeUnitId,
              ProviderId: item.providerId,
            });
            return [itemKey(item), result.MaxAvailable] as const;
          } catch {
            return [itemKey(item), 0] as const;
          }
        }),
      );

      if (!cancelled) {
        setMaxAvailableByKey(new Map(availableEntries));
      }
    };

    void load();

    return () => {
      cancelled = true;
    };
  }, [items]);

  const displayItems = useMemo<CartItemDisplay[]>(() => {
    return items.map((item) => {
      const meta = productMetaById.get(item.productId);
      const price = priceByProductId.get(item.productId);
      const unitPrice = price?.ourPrice ?? 0;
      const serviceCost = meta?.serviceCost ?? 0;
      const finalUnit = unitPrice + serviceCost;
      const maxAvailable = maxAvailableByKey.get(itemKey(item)) ?? null;
      const key = itemKey(item);

      return {
        ...item,
        productName: meta?.name || `کالا #${item.productId}`,
        imageFileId: meta?.imageFileId ?? null,
        providerName:
          meta?.providers.get(item.providerId) ||
          `تأمین‌کننده #${item.providerId}`,
        colorName: meta?.colors.get(item.colorId) || `رنگ #${item.colorId}`,
        sizeName: meta?.sizes.get(item.sizeUnitId) || `سایز #${item.sizeUnitId}`,
        unitPrice,
        serviceCost,
        finalPrice: finalUnit * item.count,
        maxAvailable,
        increaseDisabled:
          pendingKeys.has(key) ||
          (maxAvailable != null && item.count >= maxAvailable),
      };
    });
  }, [items, productMetaById, priceByProductId, maxAvailableByKey, pendingKeys]);

  const financials = useMemo(() => {
    const orderTotal = displayItems.reduce(
      (sum, item) => sum + item.unitPrice * item.count,
      0,
    );
    const serviceTotal = displayItems.reduce(
      (sum, item) => sum + item.serviceCost * item.count,
      0,
    );
    const payableTotal = orderTotal + serviceTotal;

    return {
      orderTotal,
      walletTotal: 0,
      requesterTotal: orderTotal,
      serviceTotal,
      payableTotal,
    };
  }, [displayItems]);

  const handleIncrease = async (item: CreateOrderCartItem) => {
    const key = itemKey(item);
    if (pendingKeys.has(key)) {
      return;
    }

    setPendingKeys((previous) => new Set(previous).add(key));
    setActionError(null);

    try {
      const result =
        await new GetProductAvailableCountBySizeColorProviderService(
          new HttpClient(),
        ).GetAvailableCount({
          ProductId: item.productId,
          ColorId: item.colorId,
          SizeUnitId: item.sizeUnitId,
          ProviderId: item.providerId,
        });

      setMaxAvailableByKey((previous) => {
        const next = new Map(previous);
        next.set(key, result.MaxAvailable);
        return next;
      });

      if (item.count + 1 <= result.MaxAvailable) {
        await increaseItemCount(item, 1);
      }
    } catch (error) {
      setActionError(
        error instanceof Error
          ? error.message
          : "افزایش تعداد آیتم ناموفق بود.",
      );
    } finally {
      setPendingKeys((previous) => {
        const next = new Set(previous);
        next.delete(key);
        return next;
      });
    }
  };

  const handleDecrease = async (item: CreateOrderCartItem) => {
    const key = itemKey(item);
    if (pendingKeys.has(key)) {
      return;
    }

    setPendingKeys((previous) => new Set(previous).add(key));
    setActionError(null);

    try {
      if (item.count <= 1) {
        await removeFromCart(item);
        return;
      }
      await decreaseItemCount(item, 1);
    } catch (error) {
      setActionError(
        error instanceof Error
          ? error.message
          : "کاهش تعداد آیتم ناموفق بود.",
      );
    } finally {
      setPendingKeys((previous) => {
        const next = new Set(previous);
        next.delete(key);
        return next;
      });
    }
  };

  if (successResult) {
    return (
      <SuccessfullResult
        orderId={successResult.OrderId}
        totalCost={successResult.TotalCost}
      />
    );
  }

  if (items.length === 0) {
    return <EmptyCart />;
  }

  if (step === "finalize") {
    return (
      <FinalizeOrderStep
        items={displayItems}
        orderTotal={financials.orderTotal}
        walletTotal={financials.walletTotal}
        requesterTotal={financials.requesterTotal}
        serviceTotal={financials.serviceTotal}
        payableTotal={financials.payableTotal}
        onBack={() => setStep("cart")}
        onOrderSuccess={setSuccessResult}
      />
    );
  }

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(17.5rem,22rem)]">
      <div className="min-w-0 space-y-3">
        {actionError ? (
          <p className="rounded-xl bg-red-50 px-3 py-2 text-xs text-red-700">
            {actionError}
          </p>
        ) : null}
        <SelectedItemsList
          items={displayItems}
          onIncrease={(item) => {
            void handleIncrease(item);
          }}
          onDecrease={(item) => {
            void handleDecrease(item);
          }}
        />
      </div>

      <FinancialSection
        className="lg:sticky lg:top-4"
        orderTotal={financials.orderTotal}
        walletTotal={financials.walletTotal}
        requesterTotal={financials.requesterTotal}
        serviceTotal={financials.serviceTotal}
        payableTotal={financials.payableTotal}
        confirmDisabled={items.length === 0}
        onConfirm={() => setStep("finalize")}
      />
    </div>
  );
}
