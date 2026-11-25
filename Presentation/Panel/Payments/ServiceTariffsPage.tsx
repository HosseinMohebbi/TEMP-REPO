"use client";

import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import {
  ServiceCostCategoriesService,
  type ServiceCostCategoryItemDTO,
} from "@/Application/Attributes/Services/ServiceCostCategoriesService";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import { ServiceTariffFormModal } from "./ServiceTariffFormModal";
import { ServiceTariffHistoryModal } from "./ServiceTariffHistoryModal";
import ServiceTariffsContainerHeader from "./ServiceTariffsContainerHeader";
import ServiceTariffsContainerItem from "./ServiceTariffsContainerItem";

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
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-lg font-bold text-foreground sm:text-xl">
          لیست تعرفه‌های خدمات
        </h1>

        <button
          type="button"
          onClick={() => setIsCreateOpen(true)}
          className="inline-flex w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark sm:w-auto"
        >
          <Plus className="size-4" aria-hidden strokeWidth={2} />
          تعریف تعرفه جدید
        </button>
      </div>

      <p className="text-sm text-muted">
        مجموع {toPersianDigits(items.length)} تعرفه
      </p>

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

      <div className="rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5">
        <div className="overflow-x-auto rounded-xl border border-border">
          <div className="w-full min-w-[44rem]">
            <ServiceTariffsContainerHeader />
            {isLoading ? (
              <p className="px-4 py-8 text-center text-sm text-muted">
                در حال بارگذاری...
              </p>
            ) : items.length === 0 ? (
              <p className="px-4 py-8 text-center text-sm text-muted">
                تعرفه‌ای یافت نشد.
              </p>
            ) : (
              items.map((item, index) => (
                <ServiceTariffsContainerItem
                  key={item.Id}
                  rowNumber={index + 1}
                  name={item.Name}
                  currentCost={item.CurrentCost}
                  onViewHistory={() => setHistoryItem(item)}
                  onEdit={() => setEditingItem(item)}
                />
              ))
            )}
          </div>
        </div>
      </div>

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
