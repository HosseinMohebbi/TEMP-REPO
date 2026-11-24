"use client";

import {
  cloneElement,
  isValidElement,
  useEffect,
  useState,
  type ReactElement,
} from "react";
import type { GetAllProvidersItemServiceOutputDTO } from "@/Application/Providers/DTOs/Output/GetAllProvidersServiceOutputDTO";
import { ChangeProviderStatusService } from "@/Application/Providers/Services/ChangeProviderStatusService";
import { GetAllProvidersService } from "@/Application/Providers/Services/GetAllProvidersService";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import { EditProviderModal } from "./EditProviderModal";
import ProvidersContainerHeader from "./ProvidersContainerHeader";
import ProvidersContainerItem from "./ProvidersContainerItem";

const PAGE_SIZE_OPTIONS = [5, 10, 15, 20] as const;

type CreateButtonProps = {
  onCreated?: () => void;
};

type ProvidersListProps = {
  createButton: ReactElement<CreateButtonProps>;
};

export function ProvidersList({ createButton }: ProvidersListProps) {
  const [providers, setProviders] = useState<
    GetAllProvidersItemServiceOutputDTO[]
  >([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState<(typeof PAGE_SIZE_OPTIONS)[number]>(
    10,
  );
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [togglingProviderId, setTogglingProviderId] = useState<number | null>(
    null,
  );
  const [editingProviderId, setEditingProviderId] = useState<number | null>(
    null,
  );

  const loadProviders = async (
    targetPage = page,
    targetPageSize = pageSize,
  ) => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await new GetAllProvidersService(new HttpClient()).GetAll({
        Page: targetPage,
        PageSize: targetPageSize,
      });

      setProviders(result.Items);
      setPage(result.Page);
      setTotalPages(Math.max(result.TotalPages, 1));
      setTotalCount(result.TotalCount);
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "بارگذاری لیست تأمین‌کنندگان ناموفق بود.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadProviders(page, pageSize);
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

  const handleToggleStatus = async (
    provider: GetAllProvidersItemServiceOutputDTO,
  ) => {
    setTogglingProviderId(provider.Id);
    setStatusMessage(null);

    const service = new ChangeProviderStatusService(new HttpClient());
    const result = provider.IsActive
      ? await service.Deactivate(provider.Id)
      : await service.Activate(provider.Id);

    setTogglingProviderId(null);
    setStatusMessage(result.Message);

    if (result.Success) {
      await loadProviders(page, pageSize);
    }
  };

  const createButtonWithRefresh = isValidElement(createButton)
    ? cloneElement(createButton, {
        onCreated: () => {
          setPage(1);
          void loadProviders(1, pageSize);
        },
      })
    : createButton;

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <h1 className="text-lg font-bold text-foreground sm:text-xl">
          لیست تأمین‌کنندگان / خیرین
        </h1>
        {createButtonWithRefresh}
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">
          مجموع {toPersianDigits(totalCount)} تأمین‌کننده / خیر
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
          <div className="w-full min-w-[48rem]">
            <ProvidersContainerHeader />
            {isLoading ? (
              <p className="px-4 py-8 text-center text-sm text-muted">
                در حال بارگذاری...
              </p>
            ) : providers.length === 0 ? (
              <p className="px-4 py-8 text-center text-sm text-muted">
                تأمین‌کننده‌ای یافت نشد.
              </p>
            ) : (
              providers.map((provider, index) => (
                <ProvidersContainerItem
                  key={provider.Id}
                  rowNumber={(page - 1) * pageSize + index + 1}
                  name={provider.Name}
                  providerTypeLabel={provider.ProviderTypeLabel}
                  isActive={provider.IsActive}
                  isToggling={togglingProviderId === provider.Id}
                  onToggleStatus={() => {
                    void handleToggleStatus(provider);
                  }}
                  onEdit={() => setEditingProviderId(provider.Id)}
                />
              ))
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

      <EditProviderModal
        isOpen={editingProviderId !== null}
        providerId={editingProviderId}
        onClose={() => setEditingProviderId(null)}
        onUpdated={() => {
          void loadProviders(page, pageSize);
        }}
      />
    </div>
  );
}
