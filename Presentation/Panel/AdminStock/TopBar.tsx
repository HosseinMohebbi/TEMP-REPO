"use client";

import type { FormEvent, ChangeEvent } from "react";
import type { PricingPolicy } from "@/Application/Domain/Enums/PricingPolicy";
import type {
  GetInventoryFiltersPositionOutputDTO,
  GetInventoryFiltersPolicyOutputDTO,
  GetInventoryFiltersProviderOutputDTO,
} from "@/Application/Inventory/DTOs/Outputs/GetInventoryFiltersOutputDTO";
import ExcelExportButton from "@/Presentation/Panel/AdminStock/ExcelExportButton";

const fieldClassName =
  "mt-1.5 w-full rounded-xl border border-border bg-white px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-brand";

const selectClassName = `${fieldClassName} appearance-none bg-[length:1rem] bg-[left_0.85rem_center] bg-no-repeat pe-3.5 ps-10`;

const selectStyle = {
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%236b7280' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
};

type TopBarProps = {
  productName?: string;
  productCode?: string;
  providerId?: number;
  storagePositionId?: number;
  pricingPolicy?: PricingPolicy | "";
  pageCount?: number;
  providers: GetInventoryFiltersProviderOutputDTO[];
  storagePositions: GetInventoryFiltersPositionOutputDTO[];
  pricingPolicies: GetInventoryFiltersPolicyOutputDTO[];
};

const TopBar = ({
  productName = "",
  productCode = "",
  providerId,
  storagePositionId,
  pricingPolicy = "",
  pageCount = 10,
  providers,
  storagePositions,
  pricingPolicies,
}: TopBarProps) => {
  const submitForm = (event: ChangeEvent<HTMLSelectElement>) => {
    event.currentTarget.form?.requestSubmit();
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    const form = event.currentTarget;
    const formData = new FormData(form);

    for (const [key, value] of formData.entries()) {
      if (String(value).trim() === "") {
        const field = form.elements.namedItem(key);
        if (
          field instanceof HTMLInputElement ||
          field instanceof HTMLSelectElement
        ) {
          field.disabled = true;
        }
      }
    }
  };

  return (
    <form
      method="get"
      onSubmit={onSubmit}
      key={`${productName}-${productCode}-${providerId ?? ""}-${storagePositionId ?? ""}-${pricingPolicy}-${pageCount}`}
      className="grid gap-3 sm:grid-cols-2 xl:grid-cols-6 xl:items-end"
    >
      <input type="hidden" name="page" value="1" />
      <input type="hidden" name="pageCount" value={String(pageCount)} />

      <label className="block text-sm font-medium text-foreground">
        نام کالا
        <input
          type="text"
          name="productName"
          defaultValue={productName}
          placeholder="جستجوی نام کالا"
          className={fieldClassName}
        />
      </label>

      <label className="block text-sm font-medium text-foreground">
        کد کالا
        <input
          type="text"
          name="productCode"
          defaultValue={productCode}
          placeholder="مثلاً BR-00001"
          className={fieldClassName}
        />
      </label>

      <label className="block text-sm font-medium text-foreground">
        تأمین‌کننده
        <select
          name="providerId"
          defaultValue={providerId != null ? String(providerId) : ""}
          className={selectClassName}
          style={selectStyle}
          onChange={submitForm}
        >
          <option value="">همه</option>
          {providers.map((provider) => (
            <option key={provider.Id} value={String(provider.Id)}>
              {provider.Name}
            </option>
          ))}
        </select>
      </label>

      <label className="block text-sm font-medium text-foreground">
        موقعیت
        <select
          name="storagePositionId"
          defaultValue={
            storagePositionId != null ? String(storagePositionId) : ""
          }
          className={selectClassName}
          style={selectStyle}
          onChange={submitForm}
        >
          <option value="">همه</option>
          {storagePositions.map((position) => (
            <option key={position.Id} value={String(position.Id)}>
              {position.Name}
            </option>
          ))}
        </select>
      </label>

      <label className="block text-sm font-medium text-foreground">
        سیاست
        <select
          name="pricingPolicy"
          defaultValue={pricingPolicy === "" ? "" : String(pricingPolicy)}
          className={selectClassName}
          style={selectStyle}
          onChange={submitForm}
        >
          <option value="">همه</option>
          {pricingPolicies.map((policy) => (
            <option key={policy.Id} value={String(policy.Id)}>
              {policy.Name}
            </option>
          ))}
        </select>
      </label>

      <div className="flex items-end">
        <ExcelExportButton />
      </div>
    </form>
  );
};

export default TopBar;
