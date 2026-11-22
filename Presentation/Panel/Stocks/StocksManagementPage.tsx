"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import type { GetAllStocksItemServiceOutputDTO } from "@/Application/Stocks/DTOs/Output/GetAllStocksServiceOutputDTO";
import { DeleteStockService } from "@/Application/Stocks/Services/DeleteStockService";
import { GetAllStocksService } from "@/Application/Stocks/Services/GetAllStocksService";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import { ConfirmDeleteModal } from "./ConfirmDeleteModal";
import { CreateStockModal } from "./CreateStockModal";
import { EditStockModal } from "./EditStockModal";
import { StockManagersModal } from "./StockManagersModal";
import type { StockManagerRole } from "./StockManagersPage";
import { StoragePositionsModal } from "./StoragePositionsModal";

const PAGE_SIZE = 10;

type StockActionTarget = {
  stockId: number;
  stockName: string;
};

type ManagersActionTarget = StockActionTarget & {
  role: StockManagerRole;
};

function TagList({ items }: { items: string[] }) {
  if (items.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <span
          key={item}
          className="inline-flex max-w-full truncate rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-700"
        >
          {toPersianDigits(item)}
        </span>
      ))}
    </div>
  );
}

function ColumnActionButton({
  onClick,
  children,
}: {
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="mt-2 inline-block cursor-pointer text-xs font-medium text-sky-600 underline underline-offset-2 transition-colors hover:text-sky-800"
    >
      {children}
    </button>
  );
}

export function StocksManagementPage() {
  const [stocks, setStocks] = useState<GetAllStocksItemServiceOutputDTO[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingStock, setEditingStock] =
    useState<GetAllStocksItemServiceOutputDTO | null>(null);
  const [deletingStock, setDeletingStock] =
    useState<GetAllStocksItemServiceOutputDTO | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteFeedback, setDeleteFeedback] = useState<string | null>(null);
  const [positionsTarget, setPositionsTarget] =
    useState<StockActionTarget | null>(null);
  const [managersTarget, setManagersTarget] =
    useState<ManagersActionTarget | null>(null);

  const loadStocks = async (targetPage = page) => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await new GetAllStocksService(new HttpClient()).GetAll({
        Page: targetPage,
        PageCount: PAGE_SIZE,
      });

      setStocks(result.Items);
      setPage(result.Page);
      setTotalPages(Math.max(result.TotalPages, 1));
      setTotalCount(result.TotalCount);
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "بارگذاری لیست انبارها ناموفق بود.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadStocks(1);
  }, []);

  const handleDelete = async () => {
    if (!deletingStock) {
      return;
    }

    setIsDeleting(true);
    setDeleteFeedback(null);

    const result = await new DeleteStockService(new HttpClient()).Delete(
      deletingStock.Id,
    );

    setIsDeleting(false);

    if (!result.Success) {
      setDeleteFeedback(result.Message);
      return;
    }

    setStatusMessage(result.Message);
    setDeletingStock(null);
    await loadStocks(page);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between">
        <div>
          <h1 className="text-lg font-bold text-brand sm:text-xl">
            مدیریت انبار
          </h1>
          <p className="mt-1 text-sm text-muted">
            {toPersianDigits(totalCount)} انبار
          </p>
        </div>
        <button
          type="button"
          onClick={() => setIsCreateOpen(true)}
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark sm:w-auto"
        >
          <Plus className="size-4" aria-hidden strokeWidth={2} />
          تعریف انبار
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

      <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
        <div className="-mx-px overflow-x-auto">
          <table className="min-w-[64rem] w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-white">
                <th className="whitespace-nowrap px-3 py-3.5 text-start text-sm font-bold text-brand sm:px-4">
                  ردیف
                </th>
                <th className="whitespace-nowrap px-3 py-3.5 text-start text-sm font-bold text-brand sm:px-4">
                  نام انبار
                </th>
                <th className="whitespace-nowrap px-3 py-3.5 text-start text-sm font-bold text-brand sm:px-4">
                  آدرس
                </th>
                <th className="whitespace-nowrap px-3 py-3.5 text-start text-sm font-bold text-brand sm:px-4">
                  موقعیت‌های انبارش
                </th>
                <th className="whitespace-nowrap px-3 py-3.5 text-start text-sm font-bold text-brand sm:px-4">
                  انباردار
                </th>
                <th className="whitespace-nowrap px-3 py-3.5 text-start text-sm font-bold text-brand sm:px-4">
                  مدیر انبار
                </th>
                <th className="whitespace-nowrap px-3 py-3.5 text-start text-sm font-bold text-brand sm:px-4">
                  عملیات
                </th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-4 py-10 text-center text-muted"
                  >
                    در حال بارگذاری...
                  </td>
                </tr>
              ) : stocks.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-4 py-10 text-center text-muted"
                  >
                    انباری ثبت نشده است. برای شروع، انبار جدید تعریف کنید.
                  </td>
                </tr>
              ) : (
                stocks.map((stock, index) => {
                  const hasActiveManager = stock.Managers.length > 0;
                  const hasPositions = stock.StoragePositions.length > 0;
                  const managerNames = stock.Managers.map((item) => item.Name);

                  return (
                    <tr
                      key={stock.Id}
                      className="border-b border-border last:border-b-0"
                    >
                      <td className="whitespace-nowrap px-3 py-4 align-top text-foreground sm:px-4">
                        {toPersianDigits((page - 1) * PAGE_SIZE + index + 1)}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 align-top font-medium text-foreground sm:px-4">
                        {toPersianDigits(stock.Name)}
                      </td>
                      <td className="max-w-[16rem] px-3 py-4 align-top text-foreground sm:px-4">
                        <span className="line-clamp-3 leading-6">
                          {toPersianDigits(stock.Address)}
                        </span>
                      </td>
                      <td className="min-w-[11rem] px-3 py-4 align-top sm:px-4">
                        <TagList
                          items={stock.StoragePositions.map((item) => item.Name)}
                        />
                        <ColumnActionButton
                          onClick={() =>
                            setPositionsTarget({
                              stockId: stock.Id,
                              stockName: stock.Name,
                            })
                          }
                        >
                          {hasPositions
                            ? "ویرایش موقعیت‌های انبارش"
                            : "ثبت موقعیت‌های انبارش"}
                        </ColumnActionButton>
                      </td>
                      <td className="min-w-[9rem] px-3 py-4 align-top sm:px-4">
                        <TagList items={managerNames} />
                        <ColumnActionButton
                          onClick={() =>
                            setManagersTarget({
                              stockId: stock.Id,
                              stockName: stock.Name,
                              role: "storekeeper",
                            })
                          }
                        >
                          {hasActiveManager
                            ? "ویرایش انباردار"
                            : "تعریف انباردار"}
                        </ColumnActionButton>
                      </td>
                      <td className="min-w-[9rem] px-3 py-4 align-top sm:px-4">
                        <TagList items={managerNames} />
                        <ColumnActionButton
                          onClick={() =>
                            setManagersTarget({
                              stockId: stock.Id,
                              stockName: stock.Name,
                              role: "manager",
                            })
                          }
                        >
                          {hasActiveManager
                            ? "ویرایش مدیر انبار"
                            : "تعریف مدیر انبار"}
                        </ColumnActionButton>
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 align-top sm:px-4">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setDeleteFeedback(null);
                              setDeletingStock(stock);
                            }}
                            className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full bg-red-50 text-red-600 transition-colors hover:bg-red-100"
                            aria-label="حذف انبار"
                          >
                            <Trash2
                              className="size-3.5"
                              aria-hidden
                              strokeWidth={1.8}
                            />
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingStock(stock)}
                            className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full bg-sky-50 text-sky-600 transition-colors hover:bg-sky-100"
                            aria-label="ویرایش انبار"
                          >
                            <Pencil
                              className="size-3.5"
                              aria-hidden
                              strokeWidth={1.8}
                            />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-3 border-t border-border px-3 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-4">
          <p className="text-xs text-muted">
            صفحه {toPersianDigits(page)} از {toPersianDigits(totalPages)}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={page <= 1 || isLoading}
              onClick={() => {
                void loadStocks(page - 1);
              }}
              className="flex-1 rounded-lg border border-border px-3 py-1.5 text-xs transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
            >
              قبلی
            </button>
            <button
              type="button"
              disabled={page >= totalPages || isLoading}
              onClick={() => {
                void loadStocks(page + 1);
              }}
              className="flex-1 rounded-lg border border-border px-3 py-1.5 text-xs transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
            >
              بعدی
            </button>
          </div>
        </div>
      </div>

      <CreateStockModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onCreated={() => {
          setStatusMessage("انبار با موفقیت ثبت شد.");
          void loadStocks(1);
        }}
      />

      <EditStockModal
        isOpen={editingStock !== null}
        stockId={editingStock?.Id ?? null}
        initialName={editingStock?.Name ?? ""}
        initialAddress={editingStock?.Address ?? ""}
        onClose={() => setEditingStock(null)}
        onUpdated={() => {
          setStatusMessage("اطلاعات انبار با موفقیت به‌روزرسانی شد.");
          void loadStocks(page);
        }}
      />

      <StoragePositionsModal
        isOpen={positionsTarget !== null}
        stockId={positionsTarget?.stockId ?? null}
        stockName={positionsTarget?.stockName ?? ""}
        onClose={() => setPositionsTarget(null)}
        onChanged={() => {
          void loadStocks(page);
        }}
      />

      <StockManagersModal
        isOpen={managersTarget !== null}
        stockId={managersTarget?.stockId ?? null}
        stockName={managersTarget?.stockName ?? ""}
        role={managersTarget?.role ?? "manager"}
        onClose={() => setManagersTarget(null)}
        onChanged={() => {
          void loadStocks(page);
        }}
      />

      <ConfirmDeleteModal
        isOpen={deletingStock !== null}
        title="حذف انبار"
        description={`آیا از حذف انبار «${deletingStock?.Name ?? ""}» مطمئن هستید؟`}
        isSubmitting={isDeleting}
        feedback={deleteFeedback}
        onClose={() => setDeletingStock(null)}
        onConfirm={() => {
          void handleDelete();
        }}
      />
    </div>
  );
}
