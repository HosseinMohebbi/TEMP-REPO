"use client";

import { useEffect, useMemo, useState } from "react";
import { ProductSubCategoriesService } from "@/Application/Attributes/Services/ProductSubCategoriesService";
import { PeopleGroupWalletService } from "@/Application/PeopleGroups/Services/PeopleGroupWalletService";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";

type WalletAllowedCategoriesProps = {
  peopleGroupId: number;
  providerId: number | null;
  disabled?: boolean;
  onSuccess?: (message: string) => void;
};

type SubCategoryOption = {
  id: number;
  name: string;
};

const WalletAllowedCategories = ({
  peopleGroupId,
  providerId,
  disabled = false,
  onSuccess,
}: WalletAllowedCategoriesProps) => {
  const [options, setOptions] = useState<SubCategoryOption[]>([]);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [registeredIds, setRegisteredIds] = useState<number[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingRegistered, setIsLoadingRegistered] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    setLoadError(null);

    const load = async () => {
      try {
        const items = await new ProductSubCategoriesService(
          new HttpClient(),
        ).GetAll();

        if (cancelled) {
          return;
        }

        const next = items
          .map((item) => ({
            id: Number(item.Id),
            name: item.ParentName
              ? `${item.ParentName} / ${item.Name}`
              : item.Name || `زیردسته ${item.Id}`,
          }))
          .filter((item) => Number.isFinite(item.id) && item.id > 0);

        setOptions(next);
      } catch (error) {
        if (!cancelled) {
          setOptions([]);
          setLoadError(
            error instanceof Error
              ? error.message
              : "دریافت زیردسته‌ها ناموفق بود.",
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
  }, []);

  useEffect(() => {
    if (providerId == null || providerId <= 0) {
      setRegisteredIds([]);
      setSelectedIds([]);
      return;
    }

    let cancelled = false;
    setIsLoadingRegistered(true);

    const loadRegistered = async () => {
      try {
        const result = await new PeopleGroupWalletService(
          new HttpClient(),
        ).GetWalletAllowedCategories({
          PeopleGroupId: peopleGroupId,
          ProviderId: providerId,
        });

        if (cancelled) {
          return;
        }

        const ids = result.SubCategoryIds;
        setRegisteredIds(ids);
        setSelectedIds(ids);
      } catch {
        if (!cancelled) {
          // Wallet may not exist yet for this provider.
          setRegisteredIds([]);
          setSelectedIds([]);
        }
      } finally {
        if (!cancelled) {
          setIsLoadingRegistered(false);
        }
      }
    };

    void loadRegistered();

    return () => {
      cancelled = true;
    };
  }, [peopleGroupId, providerId]);

  const sortedOptions = useMemo(() => {
    const registeredSet = new Set(registeredIds);
    return [...options].sort((a, b) => {
      const aRegistered = registeredSet.has(a.id) ? 0 : 1;
      const bRegistered = registeredSet.has(b.id) ? 0 : 1;
      if (aRegistered !== bRegistered) {
        return aRegistered - bRegistered;
      }
      return a.name.localeCompare(b.name, "fa");
    });
  }, [options, registeredIds]);

  const toggleId = (id: number) => {
    if (disabled || isSubmitting) {
      return;
    }

    setFeedback(null);
    setSelectedIds((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  const hasChanges = useMemo(() => {
    if (selectedIds.length !== registeredIds.length) {
      return true;
    }

    const registeredSet = new Set(registeredIds);
    return selectedIds.some((id) => !registeredSet.has(id));
  }, [selectedIds, registeredIds]);

  const canSubmit =
    !disabled &&
    !isSubmitting &&
    !isLoading &&
    !isLoadingRegistered &&
    providerId != null &&
    providerId > 0 &&
    hasChanges;

  const handleSubmit = async () => {
    setFeedback(null);

    if (providerId == null || providerId <= 0) {
      setFeedback("تأمین‌کننده را انتخاب کنید.");
      return;
    }

    if (!hasChanges) {
      setFeedback("تغییری برای ذخیره وجود ندارد.");
      return;
    }

    const service = new PeopleGroupWalletService(new HttpClient());
    setIsSubmitting(true);

    let result = await service.UpdateWalletAllowedCategories({
      PeopleGroupId: peopleGroupId,
      ProviderId: providerId,
      SubCategoryIds: selectedIds,
    });

    if (!result.Success) {
      const createWallet = await service.CreateWallet({
        PeopleGroupId: peopleGroupId,
        ProviderId: providerId,
      });

      if (createWallet.Success) {
        result = await service.UpdateWalletAllowedCategories({
          PeopleGroupId: peopleGroupId,
          ProviderId: providerId,
          SubCategoryIds: selectedIds,
        });
      }
    }

    setIsSubmitting(false);

    if (!result.Success) {
      setFeedback(result.Message);
      return;
    }

    const nextRegistered = result.SubCategoryIds;
    setRegisteredIds(nextRegistered);
    setSelectedIds(nextRegistered);

    const addedCount = result.AddedSubCategoryIds.length;
    const removedCount = result.RemovedSubCategoryIds.length;
    const message =
      addedCount > 0 || removedCount > 0
        ? `لیست مجاز به‌روزرسانی شد (${addedCount} افزوده، ${removedCount} حذف‌شده).`
        : result.Message;

    onSuccess?.(message);
  };

  const registeredCount = registeredIds.length;

  return (
    <div className="space-y-3 rounded-xl border border-border bg-white p-4">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-sm font-bold text-foreground">
          زیردسته‌های مجاز کیف‌پول
        </h3>
        {!isLoading && !loadError ? (
          <span className="text-xs text-muted">
            {options.length > 0
              ? `${options.length} مورد · ${registeredCount} ثبت‌شده · ${selectedIds.length} انتخاب‌شده`
              : "موردی نیست"}
          </span>
        ) : null}
      </div>

      {providerId == null ? (
        <p className="text-sm text-muted">
          ابتدا یک تأمین‌کننده برای کیف‌پول انتخاب کنید.
        </p>
      ) : null}

      {isLoading || isLoadingRegistered ? (
        <p className="text-sm text-muted">در حال بارگذاری زیردسته‌ها...</p>
      ) : loadError ? (
        <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
          {loadError}
        </p>
      ) : sortedOptions.length === 0 ? (
        <p className="rounded-xl border border-dashed border-border px-4 py-6 text-center text-sm text-muted">
          زیردسته‌ای از اطلاعات پایه برای انتخاب وجود ندارد.
        </p>
      ) : (
        <div className="max-h-56 space-y-1 overflow-y-auto rounded-lg border border-border bg-white p-2">
          {sortedOptions.map((option) => {
            const checked = selectedIds.includes(option.id);
            const isRegistered = registeredIds.includes(option.id);

            return (
              <label
                key={option.id}
                className={`flex cursor-pointer items-start gap-2.5 rounded-md px-2.5 py-2 text-sm transition-colors hover:bg-brand-soft ${
                  isRegistered ? "bg-brand-soft/50" : ""
                } ${
                  disabled || isSubmitting ? "cursor-not-allowed opacity-70" : ""
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  disabled={disabled || isSubmitting}
                  onChange={() => toggleId(option.id)}
                  className="mt-0.5 size-4 shrink-0 accent-brand"
                />
                <span className="min-w-0 flex-1 whitespace-normal break-words leading-5 text-foreground">
                  {option.name}
                </span>
                {isRegistered ? (
                  <span className="shrink-0 rounded-md bg-brand/10 px-2 py-0.5 text-[11px] font-medium text-brand">
                    ثبت‌شده
                  </span>
                ) : null}
              </label>
            );
          })}
        </div>
      )}

      {feedback ? (
        <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
          {feedback}
        </p>
      ) : null}

      <div className="flex justify-end">
        <button
          type="button"
          disabled={!canSubmit}
          onClick={() => {
            void handleSubmit();
          }}
          className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-brand px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? "در حال ذخیره..." : "ذخیره زیردسته‌های مجاز"}
        </button>
      </div>
    </div>
  );
};

export default WalletAllowedCategories;
