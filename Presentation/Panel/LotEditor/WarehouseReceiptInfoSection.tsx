"use client";

import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import type { CreateProductFormData } from "@/Application/Product/DTOs/Input/CreateProductServiceInputDTO";
import { GetAllProvidersService } from "@/Application/Providers/Services/GetAllProvidersService";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import { PersianDateInput } from "@/Presentation/components/PersianDateInput";
import DropDownField from "@/Presentation/Panel/ui/DropDownField";
import InputField from "@/Presentation/Panel/ui/InputField";
import TextAreaField from "@/Presentation/Panel/ui/TextAreaField";

type WarehouseReceiptInfoSectionProps = {
  state: CreateProductFormData;
  setter: Dispatch<SetStateAction<CreateProductFormData>>;
};

type ProviderOption = {
  id: number;
  name: string;
};

function getScalar(value: CreateProductFormData[string] | undefined): string {
  if (value == null || typeof value === "object") {
    return "";
  }

  return String(value);
}

const dateInputClassName =
  "w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-brand";

export function WarehouseReceiptInfoSection({
  state,
  setter,
}: WarehouseReceiptInfoSectionProps) {
  const [providerOptions, setProviderOptions] = useState<ProviderOption[]>([]);
  const [isLoadingProviders, setIsLoadingProviders] = useState(true);
  const [providersError, setProvidersError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const loadProviders = async () => {
      setIsLoadingProviders(true);
      setProvidersError(null);

      try {
        const result = await new GetAllProvidersService(
          new HttpClient(),
        ).GetAll({
          IsActive: true,
          Page: 1,
          PageSize: 100,
        });

        if (cancelled) {
          return;
        }

        setProviderOptions(
          result.Items.map((item) => ({
            id: item.Id,
            name: toPersianDigits(item.Name),
          })),
        );
      } catch (loadError) {
        if (cancelled) {
          return;
        }

        setProviderOptions([]);
        setProvidersError(
          loadError instanceof Error
            ? loadError.message
            : "بارگذاری تأمین‌کنندگان ناموفق بود.",
        );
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
  }, []);

  return (
    <section className="rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5">
      <h2 className="mb-4 text-base font-bold text-foreground sm:text-lg">
        اطلاعات رسید انبار
      </h2>

      {providersError ? (
        <p className="mb-3 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
          {providersError}
        </p>
      ) : null}

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        <label className="flex w-full flex-col gap-1.5">
          <span className="text-sm font-medium text-foreground">
            تاریخ رسید انبار
            <span className="text-red-500"> *</span>
          </span>
          <PersianDateInput
            id="receipt-date"
            value={getScalar(state.ReceiptDate)}
            onChange={(value) => {
              setter((previous) => ({
                ...previous,
                ReceiptDate: value,
              }));
            }}
            className={dateInputClassName}
            placeholder="انتخاب تاریخ رسید"
          />
        </label>
        <DropDownField
          label="تأمین‌کننده"
          name="SupplierId"
          placeholder={
            isLoadingProviders
              ? "در حال بارگذاری..."
              : "انتخاب تأمین‌کننده..."
          }
          options={providerOptions}
          state={state}
          setter={setter}
          required
          disabled={isLoadingProviders || providerOptions.length === 0}
          validationMessage="انتخاب تأمین‌کننده الزامی است."
        />
        <InputField
          label="نام تحویل‌دهنده"
          name="DelivererName"
          placeholder="نام تحویل‌دهنده"
          required
          state={state}
          setter={setter}
        />
        <InputField
          label="شماره صورتجلسه تحویل"
          name="DeliveryMinutesNumber"
          placeholder="شماره صورتجلسه"
          required
          state={state}
          setter={setter}
        />
        <TextAreaField
          label="توضیحات"
          name="Description"
          placeholder="توضیحات کلی رسید"
          required
          state={state}
          setter={setter}
          className="sm:col-span-2 xl:col-span-3"
        />
      </div>
    </section>
  );
}
