"use client";

import { useEffect, useMemo, useState } from "react";
import { Package } from "lucide-react";
import { GetProductAllColorsAndSizesService } from "@/Application/Products/Services/GetProductAllColorsAndSizesService";
import { GetProductForShopService } from "@/Application/Products/Services/GetProductForShopService";
import { GetProductProvidersService } from "@/Application/Products/Services/GetProductProvidersService";
import type { CreateOrderCartItem } from "@/Domain/CartContext";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import StepTitleBox from "@/Presentation/Panel/createnewproduct/StepTitleBox";
import OrderDetailTable from "@/Presentation/Panel/Cart/Review/OrderDetailTable";
import type { OrderDetailTableItemProps } from "@/Presentation/Panel/Cart/Review/OrderDetailTableItem";
import { useCart } from "@/Presentation/Panel/useCart";

type Props = {
  className?: string;
};

type ProductMeta = {
  name: string;
  colors: Map<number, string>;
  sizes: Map<number, string>;
  providers: Map<number, string>;
};

const OrderDetail = ({ className = "" }: Props) => {
  const { cart } = useCart();
  const items = cart.items;

  const [productMetaById, setProductMetaById] = useState<
    Map<number, ProductMeta>
  >(new Map());
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (items.length === 0) {
      return;
    }

    let cancelled = false;
    const http = new HttpClient();
    const productIds = [...new Set(items.map((item) => item.productId))];

    void (async () => {
      await Promise.resolve();
      if (cancelled) {
        return;
      }

      setIsLoading(true);
      setErrorMessage(null);

      try {
        const providerIdsByProduct = new Map<number, number[]>();
        for (const item of items) {
          const current = providerIdsByProduct.get(item.productId) ?? [];
          if (!current.includes(item.providerId)) {
            current.push(item.providerId);
          }
          providerIdsByProduct.set(item.productId, current);
        }

        const productResults = await Promise.all(
          productIds.map(async (productId) => {
            const providerIds = providerIdsByProduct.get(productId) ?? [];

            const [shop, providers, ...colorsAndSizesResults] =
              await Promise.all([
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

            return {
              productId,
              meta: {
                name: shop?.Name?.trim() || `کالا #${productId}`,
                colors,
                sizes,
                providers: providersMap,
              } satisfies ProductMeta,
            };
          }),
        );

        if (cancelled) {
          return;
        }

        const nextMeta = new Map<number, ProductMeta>();
        for (const result of productResults) {
          nextMeta.set(result.productId, result.meta);
        }
        setProductMetaById(nextMeta);
      } catch (error) {
        if (!cancelled) {
          setErrorMessage(
            error instanceof Error
              ? error.message
              : "بارگذاری جزئیات سفارش ناموفق بود.",
          );
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [items]);

  const tableItems = useMemo<OrderDetailTableItemProps[]>(() => {
    return items.map((item: CreateOrderCartItem) => {
      const meta = productMetaById.get(item.productId);

      return {
        productId: item.productId,
        providerId: item.providerId,
        colorId: item.colorId,
        sizeUnitId: item.sizeUnitId,
        productName: meta?.name || `کالا #${item.productId}`,
        providerName:
          meta?.providers.get(item.providerId) ||
          `تأمین‌کننده #${item.providerId}`,
        colorName: meta?.colors.get(item.colorId) || `رنگ #${item.colorId}`,
        sizeName:
          meta?.sizes.get(item.sizeUnitId) || `سایز #${item.sizeUnitId}`,
        count: item.count,
      };
    });
  }, [items, productMetaById]);

  return (
    <section
      className={`rounded-3xl border border-border bg-white p-4 shadow-sm sm:p-5 ${className}`}
    >
      <StepTitleBox
        title="جزئیات سفارش"
        icon={<Package className="size-5" />}
      />

      {errorMessage ? (
        <p className="mb-4 rounded-xl bg-red-50 px-3 py-2 text-xs text-red-700">
          {errorMessage}
        </p>
      ) : null}

      <div className={isLoading ? "opacity-70" : ""}>
        <OrderDetailTable items={tableItems} />
      </div>
    </section>
  );
};

export default OrderDetail;
