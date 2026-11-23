"use client";

import { useEffect, useState } from "react";
import type { GetProductProvidersItemServiceOutputDTO } from "@/Application/Products/DTOs/Output/GetProductProvidersServiceOutputDTO";
import { GetProductProvidersService } from "@/Application/Products/Services/GetProductProvidersService";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import ProviderCard from "./ProviderCard";

export type ProvidersContainerProps = {
  productId: number;
  selectedIndex?: number;
  onSelect?: (
    index: number,
    provider: GetProductProvidersItemServiceOutputDTO & { Name: string },
  ) => void;
  className?: string;
};

const ProvidersContainer = ({
  productId,
  selectedIndex,
  onSelect,
  className = "",
}: ProvidersContainerProps) => {
  const [providers, setProviders] = useState<
    Array<GetProductProvidersItemServiceOutputDTO & { Name: string }>
  >([]);
  const [internalSelected, setInternalSelected] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const activeIndex = selectedIndex ?? internalSelected;

  useEffect(() => {
    let cancelled = false;

    const loadProviders = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const result = await new GetProductProvidersService(
          new HttpClient(),
        ).GetProviders({ ProductId: productId });

        if (cancelled) {
          return;
        }

        const mapped = result.Providers.map((item, index) => ({
          ...item,
          Name: item.Name?.trim() || `تأمین‌کننده ${index + 1}`,
        }));

        setProviders(mapped);
        setInternalSelected(0);

        if (mapped[0]) {
          onSelect?.(0, mapped[0]);
        }
      } catch (loadError) {
        if (cancelled) {
          return;
        }

        setProviders([]);
        setError(
          loadError instanceof Error
            ? loadError.message
            : "بارگذاری منابع تأمین ناموفق بود.",
        );
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    void loadProviders();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- notify parent only after load
  }, [productId]);

  const selectProvider = (index: number) => {
    const provider = providers[index];
    if (!provider) {
      return;
    }

    if (selectedIndex == null) {
      setInternalSelected(index);
    }

    onSelect?.(index, provider);
  };

  return (
    <section
      className={`rounded-3xl border border-border bg-white p-4 shadow-sm sm:p-5 ${className}`}
    >
      <div className="flex flex-wrap items-baseline gap-2">
        <h2 className="text-base font-bold text-foreground sm:text-lg">
          منابع تأمین این کالا
        </h2>
        <span className="text-sm text-muted">
          (منبع مناسب را برای ثبت درخواست انتخاب کنید)
        </span>
      </div>

      {error ? (
        <p className="mt-4 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      ) : null}

      {isLoading ? (
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="h-44 animate-pulse rounded-2xl bg-surface" />
          <div className="h-44 animate-pulse rounded-2xl bg-surface" />
        </div>
      ) : providers.length === 0 ? (
        <p className="mt-4 rounded-2xl border border-border bg-surface px-4 py-8 text-center text-sm text-muted">
          منبع تأمینی برای این کالا یافت نشد.
        </p>
      ) : (
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {providers.map((provider, index) => (
            <ProviderCard
              key={provider.Id || `${provider.Name}-${index}`}
              name={provider.Name}
              inStock={provider.InStock}
              maxOrderCount={provider.MaxOrdersCount}
              creditWalletBalance={provider.AvailableBalance}
              ApplicantPayable={provider.ApplicantPrice}
              selected={activeIndex === index}
              onSelect={() => selectProvider(index)}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default ProvidersContainer;
