"use client";

import { useEffect, useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { PeopleGroupWalletService } from "@/Application/PeopleGroups/Services/PeopleGroupWalletService";
import { formatMoneyFa } from "@/Domain/Contents/ProductContent";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import DepositContainer, {
  type WalletProviderOption,
} from "./DepositContainer";
import WalletAllowedCategories from "./WalletAllowedCategories";

type WalletContainerProps = {
  peopleGroupId: number;
  providers: WalletProviderOption[];
  onDepositSuccess?: (message: string) => void;
};

const WalletContainer = ({
  peopleGroupId,
  providers,
  onDepositSuccess,
}: WalletContainerProps) => {
  const providerOptions = useMemo(
    () =>
      providers
        .filter((provider) => Number.isFinite(provider.id) && provider.id > 0)
        .map((provider) => ({
          id: provider.id,
          name: provider.name?.trim() || `تأمین‌کننده ${provider.id}`,
        })),
    [providers],
  );

  const [selectedProviderId, setSelectedProviderId] = useState<number | null>(
    null,
  );
  const [balance, setBalance] = useState<number | null>(null);
  const [isLoadingBalance, setIsLoadingBalance] = useState(false);
  const [balanceError, setBalanceError] = useState<string | null>(null);
  const [hasWallet, setHasWallet] = useState(true);
  const [isCreatingWallet, setIsCreatingWallet] = useState(false);
  const [isDepositOpen, setIsDepositOpen] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    if (providerOptions.length === 0) {
      setSelectedProviderId(null);
      return;
    }

    setSelectedProviderId((current) => {
      if (
        current != null &&
        providerOptions.some((item) => item.id === current)
      ) {
        return current;
      }
      return providerOptions[0].id;
    });
  }, [providerOptions]);

  const loadBalance = async (providerId: number) => {
    setIsLoadingBalance(true);
    setBalanceError(null);

    try {
      const result = await new PeopleGroupWalletService(
        new HttpClient(),
      ).GetBalance({
        PeopleGroupId: peopleGroupId,
        ProviderId: providerId,
      });
      setHasWallet(true);
      setBalance(result.Balance);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "دریافت موجودی کیف‌پول ناموفق بود.";
      const walletMissing =
        message.includes("کیف‌پول") || message.toLowerCase().includes("not found");

      if (walletMissing) {
        setHasWallet(false);
        setBalance(0);
        setBalanceError(null);
      } else {
        setHasWallet(true);
        setBalance(null);
        setBalanceError(message);
      }
    } finally {
      setIsLoadingBalance(false);
    }
  };

  useEffect(() => {
    if (selectedProviderId == null) {
      setBalance(null);
      setBalanceError(null);
      setHasWallet(true);
      return;
    }

    void loadBalance(selectedProviderId);
  }, [peopleGroupId, selectedProviderId]);

  const handleCreateWallet = async () => {
    if (selectedProviderId == null) {
      return;
    }

    setIsCreatingWallet(true);
    setStatusMessage(null);

    const result = await new PeopleGroupWalletService(
      new HttpClient(),
    ).CreateWallet({
      PeopleGroupId: peopleGroupId,
      ProviderId: selectedProviderId,
    });

    setIsCreatingWallet(false);

    if (!result.Success) {
      setBalanceError(result.Message);
      return;
    }

    setStatusMessage(result.Message);
    await loadBalance(selectedProviderId);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-brand/30 bg-brand-soft/40 p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 space-y-2">
            <h3 className="text-sm font-bold text-brand sm:text-base">
              موجودی فعلی کیف‌پول
            </h3>

            {providerOptions.length > 0 ? (
              <label className="flex max-w-xs flex-col gap-1.5">
                <span className="text-xs text-muted">تأمین‌کننده</span>
                <select
                  value={selectedProviderId ?? ""}
                  onChange={(event) => {
                    const nextId = Number(event.target.value);
                    setSelectedProviderId(
                      Number.isFinite(nextId) && nextId > 0 ? nextId : null,
                    );
                    setStatusMessage(null);
                    setIsDepositOpen(false);
                  }}
                  className="rounded-lg border border-border bg-white px-3 py-2 text-sm text-foreground outline-none focus:border-brand"
                >
                  {providerOptions.map((provider) => (
                    <option key={provider.id} value={provider.id}>
                      {toPersianDigits(provider.name)}
                    </option>
                  ))}
                </select>
              </label>
            ) : null}

            {isLoadingBalance ? (
              <p className="text-sm text-muted">در حال دریافت موجودی...</p>
            ) : balanceError ? (
              <p className="text-sm text-red-700">{balanceError}</p>
            ) : (
              <p className="text-lg font-bold text-foreground">
                {balance != null ? `${formatMoneyFa(balance)} تومان` : "—"}
              </p>
            )}

            {!hasWallet && selectedProviderId != null ? (
              <div className="space-y-2">
                <p className="text-xs text-muted">
                  برای این تأمین‌کننده هنوز کیف‌پول ساخته نشده است.
                </p>
                <button
                  type="button"
                  disabled={isCreatingWallet}
                  onClick={() => {
                    void handleCreateWallet();
                  }}
                  className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-brand/40 bg-white px-3 py-2 text-xs font-medium text-brand transition-colors hover:bg-brand-soft disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isCreatingWallet ? "در حال ایجاد..." : "ایجاد کیف‌پول"}
                </button>
              </div>
            ) : null}
          </div>

          {!isDepositOpen ? (
            <button
              type="button"
              disabled={providerOptions.length === 0}
              onClick={() => {
                setIsDepositOpen(true);
                setStatusMessage(null);
              }}
              className="inline-flex cursor-pointer items-center justify-center gap-2 self-start rounded-xl bg-brand px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Plus className="size-4" aria-hidden strokeWidth={2} />
              تخصیص اعتبار
            </button>
          ) : null}
        </div>
      </div>

      {providerOptions.length === 0 ? (
        <p className="rounded-xl border border-dashed border-border px-4 py-6 text-center text-sm text-muted">
          برای این گروه تأمین‌کننده‌ای از نوع شرکت/تولیدکننده یا برسان ثبت نشده
          است. معرف‌ها در انتخاب کیف‌پول نمایش داده نمی‌شوند.
        </p>
      ) : null}

      {isDepositOpen ? (
        <DepositContainer
          peopleGroupId={peopleGroupId}
          providers={providerOptions}
          defaultProviderId={selectedProviderId}
          onCancel={() => setIsDepositOpen(false)}
          onSuccess={(message) => {
            setIsDepositOpen(false);
            setStatusMessage(message);
            if (selectedProviderId != null) {
              void loadBalance(selectedProviderId);
            }
            onDepositSuccess?.(message);
          }}
        />
      ) : null}

      <WalletAllowedCategories
        peopleGroupId={peopleGroupId}
        providerId={selectedProviderId}
        onSuccess={(message) => {
          setStatusMessage(message);
        }}
      />

      {statusMessage ? (
        <p className="rounded-xl bg-brand-soft px-3 py-2 text-sm text-brand">
          {statusMessage}
        </p>
      ) : null}
    </div>
  );
};

export default WalletContainer;
