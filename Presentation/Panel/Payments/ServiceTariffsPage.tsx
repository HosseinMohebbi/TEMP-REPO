"use client";

import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import {
  ServiceCostCategoriesService,
  type ServiceCostCategoryItemDTO,
} from "@/Application/Attributes/Services/ServiceCostCategoriesService";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import { ConfirmDeleteModal } from "@/Presentation/Panel/Stocks/ConfirmDeleteModal";
import { ConfirmServiceTariffStatusModal } from "./ConfirmServiceTariffStatusModal";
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

  const [statusTargetItem, setStatusTargetItem] =
    useState<ServiceCostCategoryItemDTO | null>(null);
  const [isStatusSubmitting, setIsStatusSubmitting] = useState(false);
  const [statusFeedback, setStatusFeedback] = useState<string | null>(null);

  const [deletingItem, setDeletingItem] =
    useState<ServiceCostCategoryItemDTO | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteFeedback, setDeleteFeedback] = useState<string | null>(null);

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

  const handleRequestToggleStatus = (item: ServiceCostCategoryItemDTO) => {
    setStatusMessage(null);
    setStatusFeedback(null);
    setStatusTargetItem(item);
  };

  const handleConfirmToggleStatus = async () => {
    if (!statusTargetItem) {
      return;
    }

    setIsStatusSubmitting(true);
    setStatusFeedback(null);
    setStatusMessage(null);

    const service = new ServiceCostCategoriesService(new HttpClient());
    const result = statusTargetItem.IsActive
      ? await service.DeActive(statusTargetItem.Id)
      : await service.Active(statusTargetItem.Id);

    setIsStatusSubmitting(false);

    if (!result.Success) {
      setStatusFeedback(result.Message);
      return;
    }

    setStatusTargetItem(null);
    setStatusMessage(result.Message);
    await loadItems();
  };

  const handleRequestDelete = (item: ServiceCostCategoryItemDTO) => {
    setStatusMessage(null);
    setDeleteFeedback(null);
    setDeletingItem(item);
  };

  const handleConfirmDelete = async () => {
    if (!deletingItem) {
      return;
    }

    setIsDeleting(true);
    setDeleteFeedback(null);
    setStatusMessage(null);

    const result = await new ServiceCostCategoriesService(
      new HttpClient(),
    ).Delete(deletingItem.Id);

    setIsDeleting(false);

    if (!result.Success) {
      setDeleteFeedback(result.Message);
      return;
    }

    setDeletingItem(null);
    setStatusMessage(result.Message);
    await loadItems();
  };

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
          <div className="w-full min-w-[60rem]">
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
                  isActive={item.IsActive}
                  isToggling={
                    isStatusSubmitting && statusTargetItem?.Id === item.Id
                  }
                  onViewHistory={() => setHistoryItem(item)}
                  onEdit={() => setEditingItem(item)}
                  onToggleStatus={() => handleRequestToggleStatus(item)}
                  onDelete={() => handleRequestDelete(item)}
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

      <ConfirmServiceTariffStatusModal
        isOpen={statusTargetItem !== null}
        tariffName={statusTargetItem?.Name ?? ""}
        nextIsActive={!(statusTargetItem?.IsActive ?? false)}
        isSubmitting={isStatusSubmitting}
        feedback={statusFeedback}
        onClose={() => {
          if (isStatusSubmitting) {
            return;
          }
          setStatusTargetItem(null);
          setStatusFeedback(null);
        }}
        onConfirm={() => {
          void handleConfirmToggleStatus();
        }}
      />

      <ConfirmDeleteModal
        isOpen={deletingItem !== null}
        title="حذف تعرفه"
        description={`آیا از حذف تعرفه «${deletingItem ? toPersianDigits(deletingItem.Name) : ""}» مطمئن هستید؟ این عملیات قابل بازگشت نیست.`}
        isSubmitting={isDeleting}
        feedback={deleteFeedback}
        onClose={() => {
          if (isDeleting) {
            return;
          }
          setDeletingItem(null);
          setDeleteFeedback(null);
        }}
        onConfirm={() => {
          void handleConfirmDelete();
        }}
      />
    </div>
  );
}
