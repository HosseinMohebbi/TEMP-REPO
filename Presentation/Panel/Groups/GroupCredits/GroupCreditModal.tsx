"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { GetPeopleGroupService } from "@/Application/PeopleGroups/Services/GetPeopleGroupService";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import type { WalletProviderOption } from "../Wallet/DepositContainer";
import WalletAllowedProductsButton from "../Wallet/WalletAllowedProductsButton";
import WalletAllowedProductsModal from "../Wallet/WalletAllowedProductsModal";
import WalletContainer from "../Wallet/WalletContainer";
import WalletHistoryTabs from "../Wallet/WalletHistoryTabs";

export type GroupCreditModalProvider = {
  Id: number;
  Name: string;
};

type GroupCreditModalProps = {
  isOpen: boolean;
  groupId: number | null;
  groupName: string;
  providers?: GroupCreditModalProvider[];
  onClose: () => void;
};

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
  const [isAllowedProductsOpen, setIsAllowedProductsOpen] = useState(false);
  const [allowedProductsMessage, setAllowedProductsMessage] = useState<
    string | null
  >(null);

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
      setIsAllowedProductsOpen(false);
      setAllowedProductsMessage(null);
      return;
    }

    let cancelled = false;

    const loadProviders = async () => {
      setIsLoadingProviders(true);
      setProvidersError(null);

      const fallback = providers.map((provider) => ({
        id: provider.Id,
        name: provider.Name,
      }));

      if (fallback.length > 0) {
        setWalletProviders(fallback);
      }

      try {
        const group = await new GetPeopleGroupService(
          new HttpClient(),
        ).GetById(groupId);

        if (cancelled) {
          return;
        }

        const nextProviders = (group.Providers ?? []).map((provider) => ({
          id: provider.Id,
          name: provider.Name,
        }));

        setWalletProviders(
          nextProviders.length > 0 ? nextProviders : fallback,
        );
      } catch (error) {
        if (!cancelled) {
          if (fallback.length === 0) {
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

          <div className="flex flex-wrap gap-2">
            <WalletAllowedProductsButton
              disabled={walletProviders.length === 0}
              onClick={() => {
                setAllowedProductsMessage(null);
                setIsAllowedProductsOpen(true);
              }}
            />
          </div>

          {allowedProductsMessage ? (
            <p className="rounded-xl bg-brand-soft px-3 py-2 text-sm text-brand">
              {allowedProductsMessage}
            </p>
          ) : null}

          <WalletHistoryTabs
            peopleGroupId={groupId}
            refreshKey={historyRefreshKey}
          />
        </div>
      </div>

      <WalletAllowedProductsModal
        isOpen={isAllowedProductsOpen}
        peopleGroupId={groupId}
        providers={walletProviders}
        onClose={() => setIsAllowedProductsOpen(false)}
        onSuccess={(message) => {
          setAllowedProductsMessage(message);
        }}
      />
    </div>
  );
}
