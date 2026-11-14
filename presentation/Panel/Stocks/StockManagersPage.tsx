"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Pencil, Plus, Trash2 } from "lucide-react";
import type { GetStockManagerItemServiceOutputDTO } from "@/Application/Stocks/DTOs/Output/GetStockManagersServiceOutputDTO";
import { CreateStockManagerService } from "@/Application/Stocks/Services/CreateStockManagerService";
import { DeleteStockManagerService } from "@/Application/Stocks/Services/DeleteStockManagerService";
import { GetStockManagersService } from "@/Application/Stocks/Services/GetStockManagersService";
import { UpdateStockManagerService } from "@/Application/Stocks/Services/UpdateStockManagerService";
import { formatIsoDateFa } from "@/Application/utils/date";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import { ConfirmDeleteModal } from "./ConfirmDeleteModal";
import { StockManagerFormModal } from "./StockManagerFormModal";

export type StockManagerRole = "storekeeper" | "manager";

type StockManagersPageProps = {
  stockId: number;
  role: StockManagerRole;
  embedded?: boolean;
  onChanged?: () => void;
};

function getRoleLabel(role: StockManagerRole) {
  return role === "storekeeper" ? "انباردار" : "مدیر انبار";
}

export function StockManagersPage({
  stockId,
  role,
  embedded = false,
  onChanged,
}: StockManagersPageProps) {
  const roleLabel = getRoleLabel(role);
  const [managers, setManagers] = useState<
    GetStockManagerItemServiceOutputDTO[]
  >([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingManager, setEditingManager] =
    useState<GetStockManagerItemServiceOutputDTO | null>(null);
  const [deletingManager, setDeletingManager] =
    useState<GetStockManagerItemServiceOutputDTO | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteFeedback, setDeleteFeedback] = useState<string | null>(null);

  const loadManagers = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await new GetStockManagersService(new HttpClient()).GetAll({
        StockId: stockId,
        Page: 1,
        PageCount: 100,
      });
      setManagers(result.Items);
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : `بارگذاری سوابق ${roleLabel} ناموفق بود.`,
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadManagers();
  }, [stockId]);

  const handleCreate = async (input: {
    UserId: number;
    StartAt: string;
    EndAt: string | null;
  }) => {
    const result = await new CreateStockManagerService(new HttpClient()).Create(
      {
        StockId: stockId,
        UserId: input.UserId,
        StartAt: input.StartAt,
        EndAt: input.EndAt,
      },
    );

    if (!result.Success) {
      return result.Message;
    }

    setStatusMessage(`${roleLabel} با موفقیت ثبت شد.`);
    await loadManagers();
    onChanged?.();
    return null;
  };

  const handleUpdate = async (input: {
    UserId: number;
    StartAt: string;
    EndAt: string | null;
  }) => {
    if (!editingManager) {
      return `${roleLabel} موردنظر یافت نشد.`;
    }

    const result = await new UpdateStockManagerService(new HttpClient()).Update(
      {
        StockManagerId: editingManager.Id,
        StartAt: input.StartAt,
        EndAt: input.EndAt,
      },
    );

    if (!result.Success) {
      return result.Message;
    }

    setStatusMessage(`اطلاعات ${roleLabel} با موفقیت به‌روزرسانی شد.`);
    await loadManagers();
    onChanged?.();
    return null;
  };

  const handleDelete = async () => {
    if (!deletingManager) {
      return;
    }

    setIsDeleting(true);
    setDeleteFeedback(null);

    const result = await new DeleteStockManagerService(new HttpClient()).Delete(
      deletingManager.Id,
    );

    setIsDeleting(false);

    if (!result.Success) {
      setDeleteFeedback(result.Message);
      return;
    }

    setStatusMessage(`${roleLabel} با موفقیت حذف شد.`);
    setDeletingManager(null);
    await loadManagers();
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
                سوابق {roleLabel}
              </h1>
              <button
                type="button"
                onClick={() => setIsCreateOpen(true)}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark sm:w-auto"
              >
                <Plus className="size-4" aria-hidden strokeWidth={2} />
                ثبت {roleLabel} جدید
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
            ثبت {roleLabel} جدید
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
          <table className="min-w-[48rem] w-full text-sm">
            <thead className="bg-surface text-foreground">
              <tr className="border-b border-border">
                <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                  ردیف
                </th>
                <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                  نام {roleLabel}
                </th>
                <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                  نام کاربری
                </th>
                <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                  تاریخ شروع
                </th>
                <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                  تاریخ پایان
                </th>
                <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                  وضعیت
                </th>
                <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                  عملیات
                </th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-muted">
                    در حال بارگذاری...
                  </td>
                </tr>
              ) : managers.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-muted">
                    سابقه‌ای ثبت نشده است.
                  </td>
                </tr>
              ) : (
                managers.map((manager, index) => (
                  <tr
                    key={manager.Id}
                    className="border-b border-border last:border-b-0"
                  >
                    <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                      {toPersianDigits(index + 1)}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                      {toPersianDigits(manager.FullName || "—")}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                      {toPersianDigits(manager.UserName || "—")}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                      {toPersianDigits(formatIsoDateFa(manager.StartAt))}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                      {toPersianDigits(formatIsoDateFa(manager.EndAt))}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 sm:px-4">
                      <span
                        className={`inline-flex rounded-lg px-2.5 py-1 text-xs font-medium ${
                          manager.IsActive
                            ? "bg-brand-soft text-brand"
                            : "bg-surface text-muted"
                        }`}
                      >
                        {manager.IsActive ? "فعال" : "غیرفعال"}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 sm:px-4">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingManager(manager)}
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
                            setDeletingManager(manager);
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

      <StockManagerFormModal
        isOpen={isCreateOpen}
        mode="create"
        roleLabel={roleLabel}
        onClose={() => setIsCreateOpen(false)}
        onSubmit={handleCreate}
      />

      <StockManagerFormModal
        isOpen={editingManager !== null}
        mode="edit"
        roleLabel={roleLabel}
        initialUserId={editingManager?.UserId ?? null}
        initialStartAt={editingManager?.StartAt ?? null}
        initialEndAt={editingManager?.EndAt ?? null}
        onClose={() => setEditingManager(null)}
        onSubmit={handleUpdate}
      />

      <ConfirmDeleteModal
        isOpen={deletingManager !== null}
        title={`حذف ${roleLabel}`}
        description={`آیا از حذف «${deletingManager?.FullName ?? ""}» مطمئن هستید؟`}
        isSubmitting={isDeleting}
        feedback={deleteFeedback}
        onClose={() => setDeletingManager(null)}
        onConfirm={() => {
          void handleDelete();
        }}
      />
    </div>
  );
}
