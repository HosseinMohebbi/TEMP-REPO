"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { GetPeopleGroupService } from "@/Application/PeopleGroups/Services/GetPeopleGroupService";
import { GetAllProvidersService } from "@/Application/Providers/Services/GetAllProvidersService";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import type { WalletProviderOption } from "../Wallet/DepositContainer";
import WalletContainer from "../Wallet/WalletContainer";
import WalletHistoryTabs from "../Wallet/WalletHistoryTabs";
import { isWalletSupplierProvider } from "../Wallet/walletProviderUtils";

export type GroupCreditModalProvider = {
  Id: number;
  Name: string;
  Type?: number;
  IsActive?: boolean;
};

type GroupCreditModalProps = {
  isOpen: boolean;
  groupId: number | null;
  groupName: string;
  providers?: GroupCreditModalProvider[];
  onClose: () => void;
};

const toWalletProviders = (
  items: Array<{
    id: number;
    name: string;
    type?: number;
    isActive?: boolean;
  }>,
): WalletProviderOption[] =>
  items
    .filter(
      (provider) =>
        Number.isFinite(provider.id) &&
        provider.id > 0 &&
        isWalletSupplierProvider(provider.type) &&
        provider.isActive !== false,
    )
    .map((provider) => ({
      id: provider.id,
      name: provider.name?.trim() || `تأمین‌کننده ${provider.id}`,
      type: provider.type,
    }));

export function GroupCreditModal({
  isOpen,
  groupId,
  groupName,
  providers = [],
  onClose,
}: GroupCreditModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [historyRefreshKey, setHistoryRefreshKey] = useState(0);
  const [walletProviders, setWalletProviders] = useState<WalletProviderOption[]>(
    [],
  );
  const [isLoadingProviders, setIsLoadingProviders] = useState(false);
  const [providersError, setProvidersError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    dialogRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || groupId == null) {
      setHistoryRefreshKey(0);
      setWalletProviders([]);
      setProvidersError(null);
      setIsLoadingProviders(false);
      return;
    }

    let cancelled = false;

    const loadProviders = async () => {
      setIsLoadingProviders(true);
      setProvidersError(null);

      const typeById = new Map<
        number,
        { type?: number; isActive?: boolean; name: string }
      >(
        providers
          .filter((provider) => Number.isFinite(provider.Id) && provider.Id > 0)
          .map((provider) => [
            provider.Id,
            {
              type: provider.Type,
              isActive: provider.IsActive,
              name: provider.Name,
            },
          ]),
      );

      try {
        const http = new HttpClient();
        const [group, providersCatalog] = await Promise.all([
          new GetPeopleGroupService(http).GetById(groupId),
          new GetAllProvidersService(http).GetAll({
            IsActive: true,
            Page: 1,
            PageSize: 500,
          }),
        ]);

        if (cancelled) {
          return;
        }

        for (const item of providersCatalog.Items) {
          if (!typeById.has(item.Id)) {
            typeById.set(item.Id, {
              type: item.ProviderType,
              isActive: item.IsActive,
              name: item.Name,
            });
          } else {
            const known = typeById.get(item.Id)!;
            typeById.set(item.Id, {
              ...known,
              type: known.type || item.ProviderType,
              isActive: known.isActive ?? item.IsActive,
            });
          }
        }

        const linkedProviders =
          (group.Providers ?? []).length > 0
            ? group.Providers
            : providers.map((provider) => ({
                Id: provider.Id,
                Name: provider.Name,
                Type: provider.Type,
                IsActive: provider.IsActive,
              }));

        const nextProviders = toWalletProviders(
          linkedProviders.map((provider) => {
            const known = typeById.get(provider.Id);
            return {
              id: provider.Id,
              name: provider.Name || known?.name || "",
              type: provider.Type || known?.type,
              isActive: provider.IsActive ?? known?.isActive,
            };
          }),
        );

        setWalletProviders(nextProviders);
      } catch (error) {
        if (!cancelled) {
          const fallback = toWalletProviders(
            providers.map((provider) => ({
              id: provider.Id,
              name: provider.Name,
              type: provider.Type,
              isActive: provider.IsActive,
            })),
          );
          if (fallback.length > 0) {
            setWalletProviders(fallback);
          } else {
            setProvidersError(
              error instanceof Error
                ? error.message
                : "دریافت تأمین‌کنندگان گروه ناموفق بود.",
            );
          }
        }
      } finally {
        if (!cancelled) {
          setIsLoadingProviders(false);
        }
      }
    };

    void loadProviders();

    return () => {
      cancelled = true;
    };
  }, [isOpen, groupId, providers]);

  if (!isOpen || groupId == null) {
    return null;
  }

  const title = `مشاهده و تخصیص اعتبار — ${toPersianDigits(groupName || "گروه")}`;

  return (
    <div className="fixed inset-0 z-[110] flex items-stretch justify-center overflow-hidden sm:items-center sm:p-4">
      <button
        type="button"
        className="absolute inset-0 bg-brand-dark/55 backdrop-blur-[2px]"
        aria-label="بستن"
        onClick={onClose}
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        className="relative z-10 flex h-[100dvh] w-full max-w-full flex-col overflow-hidden bg-white shadow-xl outline-none sm:h-auto sm:max-h-[90vh] sm:max-w-4xl sm:rounded-2xl"
      >
        <div className="flex items-start justify-between gap-3 border-b border-border px-4 py-4 sm:px-6">
          <h2 className="text-base font-bold text-foreground sm:text-lg">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-surface text-muted transition-colors hover:bg-border/60 hover:text-foreground"
            aria-label="بستن"
          >
            <X className="size-4" aria-hidden strokeWidth={1.8} />
          </button>
        </div>

        <div className="min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain px-4 py-4 sm:px-6 sm:py-5">
          {isLoadingProviders && walletProviders.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted">
              در حال آماده‌سازی کیف‌پول...
            </p>
          ) : null}

          {providersError ? (
            <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
              {providersError}
            </p>
          ) : null}

          <WalletContainer
            peopleGroupId={groupId}
            providers={walletProviders}
            onDepositSuccess={() => {
              setHistoryRefreshKey((current) => current + 1);
            }}
          />

          <WalletHistoryTabs
            peopleGroupId={groupId}
            refreshKey={historyRefreshKey}
          />
        </div>
      </div>
    </div>
  );
}
