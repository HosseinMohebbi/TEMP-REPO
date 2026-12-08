"use client";

import { useEffect, useState } from "react";
import { PeopleGroupWalletService } from "@/Application/PeopleGroups/Services/PeopleGroupWalletService";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import DepositHistoryHeader from "./DepositHistoryHeader";
import DepositHistoryItem from "./DepositHistoryItem";

export type DepositHistoryRow = {
  Id: number;
  ProviderName: string;
  Amount: number;
  CreatedAt: string;
  IsActive: boolean;
};

type DepositHistoryProps = {
  peopleGroupId: number;
  providerId?: number | null;
  refreshKey?: number;
};

const PAGE_SIZE = 10;

const DepositHistory = ({
  peopleGroupId,
  providerId = null,
  refreshKey = 0,
}: DepositHistoryProps) => {
  const [items, setItems] = useState<DepositHistoryRow[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setPage(1);
  }, [peopleGroupId, providerId, refreshKey]);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const result = await new PeopleGroupWalletService(
          new HttpClient(),
        ).GetDepositHistory({
          PeopleGroupId: peopleGroupId,
          ProviderId: providerId ?? undefined,
          Page: page,
          PageSize: PAGE_SIZE,
        });

        if (cancelled) {
          return;
        }

        setItems(result.Deposits);
        setTotalPages(Math.max(result.PageCount || 1, 1));
      } catch (loadError) {
        if (!cancelled) {
          setItems([]);
          setError(
            loadError instanceof Error
              ? loadError.message
              : "بارگذاری تاریخچه واریز ناموفق بود.",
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
  }, [peopleGroupId, providerId, page, refreshKey]);

  return (
    <div className="space-y-3">
      <div className="overflow-x-auto rounded-xl border border-border">
        <div className="w-full min-w-[40rem]">
          <DepositHistoryHeader />
          {isLoading ? (
            <p className="px-4 py-8 text-center text-sm text-muted">
              در حال بارگذاری تاریخچه واریز...
            </p>
          ) : error ? (
            <p className="px-4 py-8 text-center text-sm text-red-700">{error}</p>
          ) : items.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-muted">
              تاریخچه واریزی ثبت نشده است.
            </p>
          ) : (
            items.map((item, index) => (
              <DepositHistoryItem
                key={item.Id}
                index={(page - 1) * PAGE_SIZE + index + 1}
                providerName={item.ProviderName}
                amount={item.Amount}
                createdAt={item.CreatedAt}
                isActive={item.IsActive}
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

export default DepositHistory;
