"use client";

import { useEffect, useMemo, useState } from "react";
import { PeopleGroupWalletService } from "@/Application/PeopleGroups/Services/PeopleGroupWalletService";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import WithdrawHistoryHeader from "./WithdrawHistoryHeader";
import WithdrawHistoryItem from "./WithdrawHistoryItem";

export type WithdrawHistoryRow = {
  Key: string;
  OrderId: number;
  ProductName: string;
  Price: number;
  PaidFromWallet: number;
  CreaterUserFullName: string;
};

type WithdrawHistoryProps = {
  peopleGroupId: number;
  refreshKey?: number;
};

const PAGE_SIZE = 10;

const WithdrawHistory = ({
  peopleGroupId,
  refreshKey = 0,
}: WithdrawHistoryProps) => {
  const [rows, setRows] = useState<WithdrawHistoryRow[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setPage(1);
  }, [peopleGroupId, refreshKey]);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const result = await new PeopleGroupWalletService(
          new HttpClient(),
        ).GetWithdrawHistory({
          PeopleGroupId: peopleGroupId,
          PageNumber: page,
          PageSize: PAGE_SIZE,
        });

        if (cancelled) {
          return;
        }

        const flattened: WithdrawHistoryRow[] = [];
        for (const order of result.Orders) {
          for (const item of order.Items) {
            flattened.push({
              Key: `${order.OrderId}-${item.Id}`,
              OrderId: order.OrderId,
              ProductName: item.ProductName,
              Price: item.Price,
              PaidFromWallet: item.PaidFromWallet,
              CreaterUserFullName: order.CreaterUserFullName,
            });
          }
        }

        setRows(flattened);
        setTotalPages(Math.max(result.TotalPages || 1, 1));
      } catch (loadError) {
        if (!cancelled) {
          setRows([]);
          setError(
            loadError instanceof Error
              ? loadError.message
              : "بارگذاری تاریخچه برداشت ناموفق بود.",
          );
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    void load();

    return () => {
      cancelled = true;
    };
  }, [peopleGroupId, page, refreshKey]);

  const startIndex = useMemo(() => (page - 1) * PAGE_SIZE, [page]);

  return (
    <div className="space-y-3">
      <div className="overflow-x-auto rounded-xl border border-border">
        <div className="w-full min-w-[52rem]">
          <WithdrawHistoryHeader />
          {isLoading ? (
            <p className="px-4 py-8 text-center text-sm text-muted">
              در حال بارگذاری تاریخچه برداشت...
            </p>
          ) : error ? (
            <p className="px-4 py-8 text-center text-sm text-red-700">{error}</p>
          ) : rows.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-muted">
              تاریخچه برداشتی ثبت نشده است.
            </p>
          ) : (
            rows.map((row, index) => (
              <WithdrawHistoryItem
                key={row.Key}
                index={startIndex + index + 1}
                orderId={row.OrderId}
                productName={row.ProductName}
                price={row.Price}
                paidFromWallet={row.PaidFromWallet}
                createrUserFullName={row.CreaterUserFullName}
              />
            ))
          )}
        </div>
      </div>

      {totalPages > 1 ? (
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm text-muted">
            صفحه {toPersianDigits(page)} از {toPersianDigits(totalPages)}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={page <= 1 || isLoading}
              onClick={() => setPage((current) => Math.max(1, current - 1))}
              className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-border bg-white px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-50"
            >
              قبلی
            </button>
            <button
              type="button"
              disabled={page >= totalPages || isLoading}
              onClick={() =>
                setPage((current) => Math.min(totalPages, current + 1))
              }
              className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-border bg-white px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-50"
            >
              بعدی
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default WithdrawHistory;
