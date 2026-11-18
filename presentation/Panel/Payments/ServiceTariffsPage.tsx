"use client";

import { useEffect, useState } from "react";
import { Pencil, Plus, Wallet } from "lucide-react";
import {
  ServiceCostCategoriesService,
  type ServiceCostCategoryItemDTO,
} from "@/Application/Attributes/Services/ServiceCostCategoriesService";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import { ServiceTariffFormModal } from "./ServiceTariffFormModal";
import { ServiceTariffHistoryModal } from "./ServiceTariffHistoryModal";

const CARD_ACCENTS = [
  {
    card: "border-emerald-100 bg-emerald-50/80",
    icon: "bg-emerald-100 text-emerald-700",
  },
  {
    card: "border-violet-100 bg-violet-50/80",
    icon: "bg-violet-100 text-violet-700",
  },
  {
    card: "border-orange-100 bg-orange-50/70",
    icon: "bg-orange-100 text-orange-700",
  },
] as const;

export function ServiceTariffsPage() {
  const [items, setItems] = useState<ServiceCostCategoryItemDTO[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingItem, setEditingItem] =
    useState<ServiceCostCategoryItemDTO | null>(null);
  const [historyItem, setHistoryItem] =
    useState<ServiceCostCategoryItemDTO | null>(null);

  const loadItems = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await new ServiceCostCategoriesService(
        new HttpClient(),
      ).GetAll();
      setItems(result);
    } catch (loadError) {
      setItems([]);
      setError(
        loadError instanceof Error
          ? loadError.message
          : "بارگذاری تعرفه‌های خدمات ناموفق بود.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadItems();
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-lg font-bold text-foreground sm:text-xl">
            ثبت تعرفه خدمات
          </h1>
          <p className="mt-1 text-sm leading-7 text-muted">
            تعریف و مدیریت هزینه پردازش خدمات به ازای هر قلم
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsCreateOpen(true)}
          className="inline-flex w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark sm:w-auto"
        >
          <Plus className="size-4" aria-hidden strokeWidth={2} />
          تعریف تعرفه جدید
        </button>
      </div>

      {statusMessage ? (
        <p className="rounded-xl bg-brand-soft px-3 py-2 text-sm text-brand">
          {statusMessage}
        </p>
      ) : null}

      {error ? (
        <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      ) : null}

      {/* <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {isLoading
          ? Array.from({ length: 3 }).map((_, index) => (
              <div
                key={`skeleton-${index}`}
                className="h-28 animate-pulse rounded-2xl border border-border bg-surface"
              />
            ))
          : items.length > 0
            ? items.map((item, index) => {
                const accent = CARD_ACCENTS[index % CARD_ACCENTS.length];
                return (
                  <article
                    key={item.Id}
                    className={`rounded-2xl border p-4 shadow-sm ${accent.card}`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h2 className="truncate text-sm font-bold text-foreground">
                          {toPersianDigits(item.Name)}
                        </h2>
                        <p className="mt-3 text-xl font-bold text-foreground">
                          —
                        </p>
                        <p className="mt-1 text-xs text-muted">
                          به ازای هر قلم
                        </p>
                      </div>
                      <span
                        className={`inline-flex size-10 shrink-0 items-center justify-center rounded-xl ${accent.icon}`}
                        aria-hidden
                      >
                        <Wallet className="size-5" strokeWidth={1.8} />
                      </span>
                    </div>
                  </article>
                );
              })
            : (
              <div className="rounded-2xl border border-dashed border-border bg-white px-4 py-8 text-center text-sm text-muted sm:col-span-2 xl:col-span-3">
                هنوز تعرفه‌ای ثبت نشده است.
              </div>
            )}
      </div> */}

      <section className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
        <div className="border-b border-border px-4 py-3 sm:px-5">
          <h2 className="text-sm font-bold text-foreground sm:text-base">
            لیست تعرفه‌های خدمات
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-[40rem] w-full text-sm">
            <thead className="bg-surface text-foreground">
              <tr className="border-b border-border">
                <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                  ردیف
                </th>
                <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                  نام تعرفه
                </th>
                <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                  هزینه خدمات به ازای هر قلم
                </th>
                <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                  سوابق
                </th>
                <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                  عملیات
                </th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-10 text-center text-muted"
                  >
                    در حال بارگذاری...
                  </td>
                </tr>
              ) : items.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-10 text-center text-muted"
                  >
                    تعرفه‌ای یافت نشد.
                  </td>
                </tr>
              ) : (
                items.map((item, index) => (
                  <tr
                    key={item.Id}
                    className="border-b border-border last:border-b-0"
                  >
                    <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                      {toPersianDigits(index + 1)}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                      {toPersianDigits(item.Name)}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                      {item.CurrentCost != null
                        ? `${toPersianDigits(item.CurrentCost)} تومان`
                        : "—"}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 sm:px-4">
                      <button
                        type="button"
                        onClick={() => setHistoryItem(item)}
                        className="inline-flex cursor-pointer items-center rounded-lg border border-foreground/20 bg-white px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-surface"
                      >
                        مشاهده سوابق
                      </button>
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 sm:px-4">
                      <button
                        type="button"
                        onClick={() => setEditingItem(item)}
                        className="inline-flex size-9 cursor-pointer items-center justify-center rounded-lg bg-brand-soft text-brand transition-colors hover:bg-brand/15"
                        aria-label={`ثبت هزینه جدید برای ${item.Name}`}
                      >
                        <Pencil
                          className="size-4"
                          aria-hidden
                          strokeWidth={1.8}
                        />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <ServiceTariffFormModal
        isOpen={isCreateOpen}
        mode="create"
        onClose={() => setIsCreateOpen(false)}
        onSaved={(message) => {
          setStatusMessage(message);
          void loadItems();
        }}
      />

      <ServiceTariffFormModal
        isOpen={editingItem !== null}
        mode="edit"
        tariffId={editingItem?.Id ?? null}
        initialName={editingItem?.Name ?? ""}
        initialCost={editingItem?.CurrentCost ?? null}
        onClose={() => setEditingItem(null)}
        onSaved={(message) => {
          setStatusMessage(message);
          void loadItems();
        }}
      />

      <ServiceTariffHistoryModal
        isOpen={historyItem !== null}
        tariffId={historyItem?.Id ?? null}
        tariffName={historyItem?.Name ?? ""}
        onClose={() => setHistoryItem(null)}
      />
    </div>
  );
}
