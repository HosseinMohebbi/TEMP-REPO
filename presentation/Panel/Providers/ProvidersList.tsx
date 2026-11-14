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
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [togglingProviderId, setTogglingProviderId] = useState<number | null>(
    null,
  );

  const loadProviders = async (targetPage = page) => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await new GetAllProvidersService(new HttpClient()).GetAll({
        Page: targetPage,
        PageSize: 10,
      });

      setProviders(result.Items);
      setPage(result.Page);
      setTotalPages(Math.max(result.TotalPages, 1));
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
    void loadProviders(1);
  }, []);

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
      await loadProviders(page);
    }
  };

  const createButtonWithRefresh = isValidElement(createButton)
    ? cloneElement(createButton, {
        onCreated: () => {
          void loadProviders(1);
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
                  نام
                </th>
                <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                  نوع
                </th>
                <th className="whitespace-nowrap px-3 py-3 text-start font-bold sm:px-4">
                  وضعیت
                </th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={4} className="px-4 py-10 text-center text-muted">
                    در حال بارگذاری...
                  </td>
                </tr>
              ) : providers.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-4 py-10 text-center text-muted">
                    تأمین‌کننده‌ای یافت نشد.
                  </td>
                </tr>
              ) : (
                providers.map((provider, index) => (
                  <tr
                    key={provider.Id}
                    className="border-b border-border last:border-b-0"
                  >
                    <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                      {toPersianDigits((page - 1) * 10 + index + 1)}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                      {toPersianDigits(provider.Name)}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-foreground sm:px-4">
                      {toPersianDigits(provider.ProviderTypeLabel)}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 sm:px-4">
                      <label className="inline-flex cursor-pointer items-center gap-2">
                        <input
                          type="checkbox"
                          role="switch"
                          checked={provider.IsActive}
                          disabled={togglingProviderId === provider.Id}
                          onChange={() => {
                            void handleToggleStatus(provider);
                          }}
                          className="peer sr-only"
                        />
                        <span
                          className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
                            provider.IsActive ? "bg-brand" : "bg-border"
                          }`}
                        >
                          <span
                            className={`absolute top-1 size-4 rounded-full bg-white transition-all ${
                              provider.IsActive ? "start-6" : "start-1"
                            }`}
                          />
                        </span>
                        <span className="text-xs text-muted">
                          {provider.IsActive ? "فعال" : "غیرفعال"}
                        </span>
                      </label>
                    </td>
                  </tr>
                ))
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
                void loadProviders(page - 1);
              }}
              className="flex-1 rounded-lg border border-border px-3 py-1.5 text-xs transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
            >
              قبلی
            </button>
            <button
              type="button"
              disabled={page >= totalPages || isLoading}
              onClick={() => {
                void loadProviders(page + 1);
              }}
              className="flex-1 rounded-lg border border-border px-3 py-1.5 text-xs transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
            >
              بعدی
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
