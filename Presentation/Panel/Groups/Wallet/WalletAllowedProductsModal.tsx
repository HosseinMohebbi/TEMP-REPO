"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { X } from "lucide-react";
import type { CreateProductFormData } from "@/Application/Product/DTOs/Input/CreateProductServiceInputDTO";
import { PeopleGroupWalletService } from "@/Application/PeopleGroups/Services/PeopleGroupWalletService";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import ProductPicker from "@/Presentation/Panel/ui/ProductPicker/ProductPicker";
import type { WalletProviderOption } from "./DepositContainer";

type WalletAllowedProductsModalProps = {
  isOpen: boolean;
  peopleGroupId: number;
  providers: WalletProviderOption[];
  defaultProviderId?: number | null;
  onClose: () => void;
  onSuccess?: (message: string) => void;
};

const getSelectedProductIds = (state: CreateProductFormData): number[] => {
  const raw = state.ProductIds;
  if (!Array.isArray(raw)) {
    return [];
  }
  return raw.filter((item): item is number => typeof item === "number" && item > 0);
};

const WalletAllowedProductsModal = ({
  isOpen,
  peopleGroupId,
  providers,
  defaultProviderId = null,
  onClose,
  onSuccess,
}: WalletAllowedProductsModalProps) => {
  const dialogRef = useRef<HTMLDivElement>(null);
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

  const [formState, setFormState] = useState<CreateProductFormData>({
    ProductIds: [],
  });
  const [providerId, setProviderId] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    setFormState({ ProductIds: [] });
    setFeedback(null);
    setIsSubmitting(false);

    if (providerOptions.length === 0) {
      setProviderId(null);
      return;
    }

    if (
      defaultProviderId != null &&
      providerOptions.some((item) => item.id === defaultProviderId)
    ) {
      setProviderId(defaultProviderId);
      return;
    }

    setProviderId(providerOptions[0].id);
  }, [isOpen, providerOptions, defaultProviderId]);

  if (!isOpen) {
    return null;
  }

  const selectedIds = getSelectedProductIds(formState);

  const handleSubmit = async () => {
    setFeedback(null);

    if (providerId == null || providerId <= 0) {
      setFeedback("تأمین‌کننده را انتخاب کنید.");
      return;
    }

    if (selectedIds.length === 0) {
      setFeedback("حداقل یک کالا انتخاب کنید.");
      return;
    }

    const service = new PeopleGroupWalletService(new HttpClient());
    setIsSubmitting(true);

    let result = await service.CreateWalletAllowedProducts({
      PeopleGroupId: peopleGroupId,
      ProviderId: providerId,
      ProductIds: selectedIds,
    });

    if (!result.Success) {
      const createWallet = await service.CreateWallet({
        PeopleGroupId: peopleGroupId,
        ProviderId: providerId,
      });

      if (createWallet.Success) {
        result = await service.CreateWalletAllowedProducts({
          PeopleGroupId: peopleGroupId,
          ProviderId: providerId,
          ProductIds: selectedIds,
        });
      }
    }

    setIsSubmitting(false);

    if (!result.Success) {
      setFeedback(result.Message);
      return;
    }

    const addedCount = result.AddedProductIds.length;
    const alreadyCount = result.AlreadyAllowedProductIds.length;
    const message =
      addedCount > 0
        ? result.Message
        : alreadyCount > 0
          ? "کالاهای انتخاب‌شده قبلاً در لیست مجاز بودند."
          : result.Message;

    onSuccess?.(message);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-end justify-center sm:items-center sm:p-4">
      <button
        type="button"
        aria-label="بستن"
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="مدیریت کالاهای ارائه‌شده"
        tabIndex={-1}
        className="relative z-10 flex h-[100dvh] w-full max-w-full flex-col overflow-hidden bg-white shadow-xl outline-none sm:h-auto sm:max-h-[90vh] sm:max-w-3xl sm:rounded-2xl"
      >
        <div className="flex shrink-0 items-start justify-between gap-3 border-b border-border px-4 py-3 sm:px-5">
          <h2 className="text-base font-bold text-foreground sm:text-lg">
            مدیریت کالاهای ارائه‌شده توسط گروه
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-foreground"
            aria-label="بستن"
          >
            <X className="size-5" aria-hidden strokeWidth={1.8} />
          </button>
        </div>

        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain p-4 sm:p-5">
          {providerOptions.length === 0 ? (
            <p className="rounded-xl border border-dashed border-border px-4 py-6 text-center text-sm text-muted">
              برای این گروه تأمین‌کننده‌ای ثبت نشده است.
            </p>
          ) : (
            <>
              <label className="flex max-w-sm flex-col gap-1.5">
                <span className="text-sm font-medium text-foreground">
                  تأمین‌کننده <span className="text-red-500">*</span>
                </span>
                <select
                  value={providerId ?? ""}
                  disabled={isSubmitting}
                  onChange={(event) => {
                    const nextId = Number(event.target.value);
                    setProviderId(
                      Number.isFinite(nextId) && nextId > 0 ? nextId : null,
                    );
                    setFeedback(null);
                  }}
                  className="rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-brand disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {providerOptions.map((provider) => (
                    <option key={provider.id} value={provider.id}>
                      {provider.name}
                    </option>
                  ))}
                </select>
              </label>

              <ProductPicker
                label="کالاهای مجاز کیف‌پول"
                name="ProductIds"
                state={formState}
                setter={setFormState}
                required
                disabled={isSubmitting}
                validationMessage="حداقل یک کالا انتخاب کنید"
              />
            </>
          )}

          {feedback ? (
            <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
              {feedback}
            </p>
          ) : null}
        </div>

        <div className="flex shrink-0 flex-wrap items-center justify-end gap-2 border-t border-border px-4 py-3 sm:px-5">
          <button
            type="button"
            disabled={isSubmitting}
            onClick={onClose}
            className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-border bg-white px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-70"
          >
            انصراف
          </button>
          <button
            type="button"
            disabled={
              isSubmitting ||
              providerOptions.length === 0 ||
              selectedIds.length === 0
            }
            onClick={() => {
              void handleSubmit();
            }}
            className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-brand px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? "در حال ثبت..." : "ثبت کالاهای مجاز"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default WalletAllowedProductsModal;
