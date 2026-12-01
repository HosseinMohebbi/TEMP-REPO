"use client";

import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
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
import StocksContainerHeader from "./StocksContainerHeader";
import StocksContainerItem from "./StocksContainerItem";
import { StoragePositionsModal } from "./StoragePositionsModal";

const PAGE_SIZE_OPTIONS = [5, 10, 15, 20] as const;

type StockActionTarget = {
  stockId: number;
  stockName: string;
};

type ManagersActionTarget = StockActionTarget & {
  role: StockManagerRole;
};

export function StocksManagementPage() {
  const [stocks, setStocks] = useState<GetAllStocksItemServiceOutputDTO[]>([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState<(typeof PAGE_SIZE_OPTIONS)[number]>(
    10,
  );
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

  const loadStocks = async (targetPage = page, targetPageSize = pageSize) => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await new GetAllStocksService(new HttpClient()).GetAll({
        Page: targetPage,
        PageCount: targetPageSize,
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
    void loadStocks(page, pageSize);
  }, [page, pageSize]);

  const pageNumbers = Array.from(
    { length: totalPages },
    (_, index) => index + 1,
  ).filter((pageNumber) => {
    if (totalPages <= 7) {
      return true;
    }
    if (pageNumber === 1 || pageNumber === totalPages) {
      return true;
    }
    return Math.abs(pageNumber - page) <= 1;
  });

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
    await loadStocks(page, pageSize);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <h1 className="text-lg font-bold text-foreground sm:text-xl">
          لیست انبارها
        </h1>
        <button
          type="button"
          onClick={() => setIsCreateOpen(true)}
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark sm:w-auto"
        >
          <Plus className="size-4" aria-hidden strokeWidth={2} />
          تعریف انبار
        </button>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">
          مجموع {toPersianDigits(totalCount)} انبار
        </p>
        <label className="inline-flex items-center gap-2 text-sm text-foreground">
          تعداد نمایش در صفحه
          <select
            value={pageSize}
            onChange={(event) => {
              setPageSize(
                Number(event.target.value) as (typeof PAGE_SIZE_OPTIONS)[number],
              );
              setPage(1);
            }}
            className="rounded-lg border border-border bg-white px-2.5 py-1.5 text-sm outline-none focus:border-brand"
          >
            {PAGE_SIZE_OPTIONS.map((size) => (
              <option key={size} value={size}>
                {toPersianDigits(size)}
              </option>
            ))}
          </select>
        </label>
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

      <div className="rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5">
        <div className="overflow-x-auto rounded-xl border border-border">
          <div className="w-full min-w-[72rem]">
            <StocksContainerHeader />
            {isLoading ? (
              <p className="px-4 py-8 text-center text-sm text-muted">
                در حال بارگذاری...
              </p>
            ) : stocks.length === 0 ? (
              <p className="px-4 py-8 text-center text-sm text-muted">
                انباری ثبت نشده است. برای شروع، انبار جدید تعریف کنید.
              </p>
            ) : (
              stocks.map((stock, index) => {
                const hasActiveManager = stock.Managers.length > 0;
                const hasPositions = stock.StoragePositions.length > 0;
                const managerNames = stock.Managers.map((item) => item.Name);

                return (
                  <StocksContainerItem
                    key={stock.Id}
                    rowNumber={(page - 1) * pageSize + index + 1}
                    name={stock.Name}
                    address={stock.Address}
                    storagePositionNames={stock.StoragePositions.map(
                      (item) => item.Name,
                    )}
                    storekeeperNames={managerNames}
                    managerNames={managerNames}
                    hasPositions={hasPositions}
                    hasStorekeeper={hasActiveManager}
                    hasManager={hasActiveManager}
                    onEditPositions={() =>
                      setPositionsTarget({
                        stockId: stock.Id,
                        stockName: stock.Name,
                      })
                    }
                    onEditStorekeeper={() =>
                      setManagersTarget({
                        stockId: stock.Id,
                        stockName: stock.Name,
                        role: "storekeeper",
                      })
                    }
                    onEditManager={() =>
                      setManagersTarget({
                        stockId: stock.Id,
                        stockName: stock.Name,
                        role: "manager",
                      })
                    }
                    onEdit={() => setEditingStock(stock)}
                    onDelete={() => {
                      setDeleteFeedback(null);
                      setDeletingStock(stock);
                    }}
                  />
                );
              })
            )}
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">
            صفحه {toPersianDigits(page)} از {toPersianDigits(totalPages)}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={page <= 1 || isLoading}
              onClick={() => setPage((current) => Math.max(1, current - 1))}
              className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-border bg-white px-3 py-2 text-sm text-foreground transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-50"
            >
              قبلی
            </button>

            {pageNumbers.map((pageNumber, index) => {
              const previous = pageNumbers[index - 1];
              const showEllipsis =
                previous != null && pageNumber - previous > 1;

              return (
                <span
                  key={pageNumber}
                  className="inline-flex items-center gap-2"
                >
                  {showEllipsis ? (
                    <span className="px-1 text-sm text-muted">…</span>
                  ) : null}
                  <button
                    type="button"
                    disabled={isLoading}
                    onClick={() => setPage(pageNumber)}
                    className={`inline-flex min-w-9 cursor-pointer items-center justify-center rounded-xl px-2.5 py-2 text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                      pageNumber === page
                        ? "bg-brand text-white"
                        : "border border-border bg-white text-foreground hover:bg-surface"
                    }`}
                  >
                    {toPersianDigits(pageNumber)}
                  </button>
                </span>
              );
            })}

            <button
              type="button"
              disabled={page >= totalPages || isLoading}
              onClick={() =>
                setPage((current) => Math.min(totalPages, current + 1))
              }
              className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-border bg-white px-3 py-2 text-sm text-foreground transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-50"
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
          setPage(1);
          void loadStocks(1, pageSize);
        }}
      />

      <EditStockModal
        isOpen={editingStock !== null}
        stockId={editingStock?.Id ?? null}
        initialName={editingStock?.Name ?? ""}
        initialAddress={editingStock?.Address ?? ""}
        initialManagerUserId={editingStock?.ManagerUserId ?? null}
        onClose={() => setEditingStock(null)}
        onUpdated={() => {
          setStatusMessage("اطلاعات انبار با موفقیت به‌روزرسانی شد.");
          void loadStocks(page, pageSize);
        }}
      />

      <StoragePositionsModal
        isOpen={positionsTarget !== null}
        stockId={positionsTarget?.stockId ?? null}
        stockName={positionsTarget?.stockName ?? ""}
        onClose={() => setPositionsTarget(null)}
        onChanged={() => {
          void loadStocks(page, pageSize);
        }}
      />

      <StockManagersModal
        isOpen={managersTarget !== null}
        stockId={managersTarget?.stockId ?? null}
        stockName={managersTarget?.stockName ?? ""}
        role={managersTarget?.role ?? "manager"}
        onClose={() => setManagersTarget(null)}
        onChanged={() => {
          void loadStocks(page, pageSize);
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
