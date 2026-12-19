"use client";

import { useEffect, useMemo, useState } from "react";
import { CalculateOrderPricesService } from "@/Application/Orders/Services/CalculateOrderPricesService";
import type { CalculateOrderPricesServiceOutputDTO } from "@/Application/Orders/DTOs/Outputs/CalculateOrderPricesServiceOutputDTO";
import type { CreateOrderCartItem } from "@/Domain/CartContext";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import PricingItem from "@/Presentation/Panel/Cart/Review/PricingItem";
import { useCart } from "@/Presentation/Panel/useCart";

type Props = {
  items?: CreateOrderCartItem[];
  className?: string;
};

const EMPTY_PRICES: CalculateOrderPricesServiceOutputDTO = {
  TotalOrderAmount: 0,
  WalletWithdrawableAmount: 0,
  ApplicantPayableAmount: 0,
  TotalServiceCost: 0,
  FinalPayableAmount: 0,
};

const PricingSection = ({ items, className = "" }: Props) => {
  const { cart } = useCart();
  const sourceItems = items ?? cart.items;

  const requestItems = useMemo(
    () =>
      sourceItems.map((item) => ({
        ProductId: item.productId,
        ProviderId: item.providerId,
        Count: item.count,
        ColorId: item.colorId,
        SizeUnitId: item.sizeUnitId,
        NeedyPersonIds: item.needyPersonIds ?? [],
      })),
    [sourceItems],
  );
  const hasItems = requestItems.length > 0;

  const [prices, setPrices] =
    useState<CalculateOrderPricesServiceOutputDTO>(EMPTY_PRICES);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!hasItems) {
      return;
    }

    let cancelled = false;
    const http = new HttpClient();

    void (async () => {
      await Promise.resolve();
      if (cancelled) {
        return;
      }

      setIsLoading(true);
      setErrorMessage(null);

      try {
        const result = await new CalculateOrderPricesService(
          http,
        ).CalculatePrices({
          Items: requestItems,
        });

        if (!cancelled) {
          setPrices(result);
        }
      } catch (error) {
        if (!cancelled) {
          setPrices(EMPTY_PRICES);
          setErrorMessage(
            error instanceof Error
              ? error.message
              : "محاسبه جزئیات پرداخت ناموفق بود.",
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
  }, [hasItems, requestItems]);

  const displayPrices = hasItems ? prices : EMPTY_PRICES;
  const displayError = hasItems ? errorMessage : null;
  const displayLoading = hasItems && isLoading;

  return (
    <section
      className={`min-w-0 overflow-hidden rounded-3xl bg-brand p-3.5 text-white sm:p-4 ${className}`}
    >
      <h2 className="text-sm font-bold sm:text-base">جزئیات پرداخت</h2>

      {displayError ? (
        <p className="mt-2 rounded-xl bg-white/10 px-2.5 py-1.5 text-xs text-white">
          {displayError}
        </p>
      ) : null}

      <div className={`mt-1 ${displayLoading ? "opacity-70" : ""}`}>
        <PricingItem
          label="مجموع مبلغ سفارش"
          value={displayPrices.TotalOrderAmount}
        />
        <PricingItem
          label="مجموع قابل پرداخت از کیف اعتبار گروه"
          value={displayPrices.WalletWithdrawableAmount}
        />
        <PricingItem
          label="قابل پرداخت توسط درخواست کننده"
          value={displayPrices.ApplicantPayableAmount}
        />
        <PricingItem
          label="مجموع هزینه خدمات"
          value={displayPrices.TotalServiceCost}
          dashed={false}
        />
      </div>

      <div className="mt-1 border-t border-white/35 pt-1.5">
        <PricingItem
          label="مجموع مبلغ پرداختی توسط درخواست کننده"
          value={displayPrices.FinalPayableAmount}
          dashed={false}
          emphasize
        />
      </div>

      <div className="mt-3 rounded-xl bg-[#eef6f3] px-3 py-2.5 text-center text-xs leading-6 text-foreground">
        هزینه حمل به‌صورت پس‌کرایه به شرکت حمل پرداخت می‌شود و جزو مبلغ پرداخت
        آنلاین برسان نیست.
      </div>
    </section>
  );
};

export default PricingSection;
