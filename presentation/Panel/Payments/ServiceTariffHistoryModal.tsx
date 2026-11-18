"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import {
  ServiceCostCategoriesService,
  type ServiceCostCategoryPriceItemDTO,
} from "@/Application/Attributes/Services/ServiceCostCategoriesService";
import { formatIsoDateFa } from "@/Application/utils/date";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";

type ServiceTariffHistoryModalProps = {
  isOpen: boolean;
  tariffId: number | null;
  tariffName: string;
  onClose: () => void;
};

export function ServiceTariffHistoryModal({
  isOpen,
  tariffId,
  tariffName,
  onClose,
}: ServiceTariffHistoryModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [prices, setPrices] = useState<ServiceCostCategoryPriceItemDTO[]>([]);
  const [resolvedName, setResolvedName] = useState(tariffName);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const title = resolvedName
    ? `سوابق تغییرات تعرفه ${resolvedName}`
    : "سوابق تغییرات تعرفه";

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    dialogRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || tariffId == null) {
      return;
    }

    let cancelled = false;

    const loadHistory = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const result = await new ServiceCostCategoriesService(
          new HttpClient(),
        ).GetPriceList(tariffId);

        if (cancelled) {
          return;
        }

        setResolvedName(result.ServiceCostCategoryName || tariffName);
        setPrices(result.Prices);
      } catch (loadError) {
        if (cancelled) {
          return;
        }

        setPrices([]);
        setError(
          loadError instanceof Error
            ? loadError.message
            : "بارگذاری سوابق تعرفه ناموفق بود.",
        );
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    void loadHistory();

    return () => {
      cancelled = true;
    };
  }, [isOpen, tariffId, tariffName]);

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[110] flex items-stretch justify-center overflow-hidden sm:items-center sm:p-4">
      <button
        type="button"
        className="absolute inset-0 bg-brand-dark/55 backdrop-blur-[2px]"
        aria-label="بستن"
        onClick={onClose}
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        className="relative z-10 flex h-[100dvh] w-full max-w-full flex-col overflow-x-hidden overflow-y-auto overscroll-contain bg-white p-4 shadow-xl outline-none sm:h-auto sm:max-h-[90vh] sm:max-w-3xl sm:rounded-2xl sm:p-6"
      >
        <div className="mb-5 flex items-start justify-between gap-3">
          <h2 className="text-base font-bold text-foreground sm:text-lg">
            {toPersianDigits(title)}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border text-muted transition-colors hover:bg-surface hover:text-foreground"
            aria-label="بستن"
          >
            <X className="size-4" aria-hidden strokeWidth={1.8} />
          </button>
        </div>

        {error ? (
          <p className="mb-4 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </p>
        ) : null}

        <div className="overflow-hidden rounded-2xl border border-border">
          <div className="overflow-x-auto">
            <table className="min-w-[36rem] w-full text-sm">
              <thead className="bg-brand-soft text-brand">
                <tr className="border-b border-border">
                  <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                    تاریخ
                  </th>
                  <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                    هزینه خدمات به ازای هر قلم
                  </th>
                  <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                    وضعیت
                  </th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <tr>
                    <td
                      colSpan={3}
                      className="px-4 py-10 text-center text-muted"
                    >
                      در حال بارگذاری...
                    </td>
                  </tr>
                ) : prices.length === 0 ? (
                  <tr>
                    <td
                      colSpan={3}
                      className="px-4 py-10 text-center text-muted"
                    >
                      سابقه‌ای برای این تعرفه ثبت نشده است.
                    </td>
                  </tr>
                ) : (
                  prices.map((price) => (
                    <tr
                      key={price.Id}
                      className="border-b border-border last:border-b-0"
                    >
                      <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                        {toPersianDigits(formatIsoDateFa(price.CreatedAt))}
                      </td>
                      <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                        {toPersianDigits(price.Cost)} تومان
                      </td>
                      <td className="whitespace-nowrap px-3 py-3 sm:px-4">
                        <span
                          className={`inline-flex rounded-lg px-2.5 py-1 text-xs font-medium ${
                            price.IsActive
                              ? "bg-brand-soft text-brand"
                              : "bg-surface text-muted"
                          }`}
                        >
                          {price.IsActive ? "فعال" : "غیرفعال"}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
