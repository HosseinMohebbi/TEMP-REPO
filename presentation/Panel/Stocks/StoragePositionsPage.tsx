"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Pencil, Plus, Trash2 } from "lucide-react";
import type { GetStockStoragePositionItemServiceOutputDTO } from "@/Application/Stocks/DTOs/Output/GetStockStoragePositionsServiceOutputDTO";
import { CreateStockStoragePositionService } from "@/Application/Stocks/Services/CreateStockStoragePositionService";
import { DeleteStockStoragePositionService } from "@/Application/Stocks/Services/DeleteStockStoragePositionService";
import { GetStockStoragePositionsService } from "@/Application/Stocks/Services/GetStockStoragePositionsService";
import { UpdateStockStoragePositionService } from "@/Application/Stocks/Services/UpdateStockStoragePositionService";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import { ConfirmDeleteModal } from "./ConfirmDeleteModal";
import { StoragePositionFormModal } from "./StoragePositionFormModal";

type StoragePositionsPageProps = {
  stockId: number;
  embedded?: boolean;
  onChanged?: () => void;
};

export function StoragePositionsPage({
  stockId,
  embedded = false,
  onChanged,
}: StoragePositionsPageProps) {
  const [positions, setPositions] = useState<
    GetStockStoragePositionItemServiceOutputDTO[]
  >([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingPosition, setEditingPosition] =
    useState<GetStockStoragePositionItemServiceOutputDTO | null>(null);
  const [deletingPosition, setDeletingPosition] =
    useState<GetStockStoragePositionItemServiceOutputDTO | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteFeedback, setDeleteFeedback] = useState<string | null>(null);

  const loadPositions = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await new GetStockStoragePositionsService(
        new HttpClient(),
      ).GetByStockId(stockId);
      setPositions(result.Items);
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "بارگذاری موقعیت‌های انبارش ناموفق بود.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadPositions();
  }, [stockId]);

  const handleCreate = async (name: string) => {
    const result = await new CreateStockStoragePositionService(
      new HttpClient(),
    ).Create({
      StockId: stockId,
      Name: name,
    });

    if (!result.Success) {
      return result.Message;
    }

    setStatusMessage(result.Message);
    await loadPositions();
    onChanged?.();
    return null;
  };

  const handleUpdate = async (name: string) => {
    if (!editingPosition) {
      return "موقعیت موردنظر یافت نشد.";
    }

    const result = await new UpdateStockStoragePositionService(
      new HttpClient(),
    ).Update({
      StoragePositionId: editingPosition.Id,
      Name: name,
    });

    if (!result.Success) {
      return result.Message;
    }

    setStatusMessage(result.Message);
    await loadPositions();
    onChanged?.();
    return null;
  };

  const handleDelete = async () => {
    if (!deletingPosition) {
      return;
    }

    setIsDeleting(true);
    setDeleteFeedback(null);

    const result = await new DeleteStockStoragePositionService(
      new HttpClient(),
    ).Delete(deletingPosition.Id);

    setIsDeleting(false);

    if (!result.Success) {
      setDeleteFeedback(result.Message);
      return;
    }

    setStatusMessage(result.Message);
    setDeletingPosition(null);
    await loadPositions();
    onChanged?.();
  };

  return (
    <div className="space-y-4">
      <div
        className={`flex flex-col gap-3 ${
          embedded
            ? "sm:flex-row sm:flex-wrap sm:items-center sm:justify-end"
            : ""
        }`}
      >
        {!embedded ? (
          <>
            <Link
              href="/panel/inventory"
              className="inline-flex w-fit items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
            >
              <ArrowRight className="size-4" aria-hidden strokeWidth={1.8} />
              بازگشت به مدیریت انبار
            </Link>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
              <h1 className="text-lg font-bold text-foreground sm:text-xl">
                موقعیت‌های انبارش
              </h1>
              <button
                type="button"
                onClick={() => setIsCreateOpen(true)}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark sm:w-auto"
              >
                <Plus className="size-4" aria-hidden strokeWidth={2} />
                افزودن موقعیت جدید
              </button>
            </div>
          </>
        ) : (
          <button
            type="button"
            onClick={() => setIsCreateOpen(true)}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark sm:w-auto"
          >
            <Plus className="size-4" aria-hidden strokeWidth={2} />
            افزودن موقعیت جدید
          </button>
        )}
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

      <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
        <div className="-mx-px overflow-x-auto">
          <table className="min-w-[28rem] w-full text-sm">
            <thead className="bg-surface text-foreground">
              <tr className="border-b border-border">
                <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                  ردیف
                </th>
                <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                  موقعیت انبارش
                </th>
                <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                  عملیات
                </th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={3} className="px-4 py-10 text-center text-muted">
                    در حال بارگذاری...
                  </td>
                </tr>
              ) : positions.length === 0 ? (
                <tr>
                  <td colSpan={3} className="px-4 py-10 text-center text-muted">
                    موقعیتی ثبت نشده است.
                  </td>
                </tr>
              ) : (
                positions.map((position, index) => (
                  <tr
                    key={position.Id}
                    className="border-b border-border last:border-b-0"
                  >
                    <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                      {toPersianDigits(index + 1)}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                      {toPersianDigits(position.Name)}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 sm:px-4">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingPosition(position)}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-sky-50 px-3 py-1.5 text-xs font-medium text-sky-700 transition-colors hover:bg-sky-100"
                        >
                          <Pencil
                            className="size-3.5"
                            aria-hidden
                            strokeWidth={1.8}
                          />
                          ویرایش
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setDeleteFeedback(null);
                            setDeletingPosition(position);
                          }}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700 transition-colors hover:bg-red-100"
                        >
                          <Trash2
                            className="size-3.5"
                            aria-hidden
                            strokeWidth={1.8}
                          />
                          حذف
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <StoragePositionFormModal
        isOpen={isCreateOpen}
        mode="create"
        onClose={() => setIsCreateOpen(false)}
        onSubmit={handleCreate}
      />

      <StoragePositionFormModal
        isOpen={editingPosition !== null}
        mode="edit"
        initialName={editingPosition?.Name ?? ""}
        onClose={() => setEditingPosition(null)}
        onSubmit={handleUpdate}
      />

      <ConfirmDeleteModal
        isOpen={deletingPosition !== null}
        title="حذف موقعیت انبارش"
        description={`آیا از حذف موقعیت «${deletingPosition?.Name ?? ""}» مطمئن هستید؟`}
        isSubmitting={isDeleting}
        feedback={deleteFeedback}
        onClose={() => setDeletingPosition(null)}
        onConfirm={() => {
          void handleDelete();
        }}
      />
    </div>
  );
}
