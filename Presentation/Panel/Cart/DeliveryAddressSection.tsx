"use client";

import { useState } from "react";

const INPUT_CLASS =
  "mt-1.5 w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-brand focus:bg-white";

type AddressField = {
  key: keyof AddressFormState;
  label: string;
};

type AddressFormState = {
  recipientName: string;
  recipientMobile: string;
  province: string;
  city: string;
  postalCode: string;
};

const FIELDS: AddressField[] = [
  { key: "recipientName", label: "نام فرد تحویل گیرنده" },
  { key: "recipientMobile", label: "شماره موبایل تحویل گیرنده" },
  { key: "province", label: "استان" },
  { key: "city", label: "شهر" },
  { key: "postalCode", label: "کد پستی" },
];

const EMPTY_ADDRESS: AddressFormState = {
  recipientName: "",
  recipientMobile: "",
  province: "",
  city: "",
  postalCode: "",
};

export type DeliveryAddressSectionProps = {
  className?: string;
};

/**
 * UI placeholder for delivery address.
 * Not wired to API/DTO yet — local state only until backend fields exist.
 */
const DeliveryAddressSection = ({
  className = "",
}: DeliveryAddressSectionProps) => {
  const [form, setForm] = useState<AddressFormState>(EMPTY_ADDRESS);

  return (
    <section
      className={`rounded-3xl border border-border bg-white p-4 shadow-sm sm:p-5 ${className}`}
    >
      <h2 className="text-base font-bold text-foreground sm:text-lg">
        گیرنده و نشانی تحویل
      </h2>

      <p className="mt-3 rounded-xl border border-red-100 bg-red-50 px-3 py-2.5 text-sm leading-7 text-red-700">
        لطفاً نشانی تحویل سفارش خود را بررسی و در صورت نیاز اصلاح کنید. سفارش شما
        به نشانی ثبت‌شده در این بخش ارسال می‌شود.
      </p>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {FIELDS.map((field) => (
          <label key={field.key} className="block min-w-0">
            <span className="text-sm font-medium text-foreground">
              {field.label}
              <span className="mr-1 text-red-600" aria-hidden>
                *
              </span>
            </span>
            <input
              type="text"
              value={form[field.key]}
              onChange={(event) =>
                setForm((previous) => ({
                  ...previous,
                  [field.key]: event.target.value,
                }))
              }
              className={INPUT_CLASS}
            />
          </label>
        ))}
      </div>
    </section>
  );
};

export default DeliveryAddressSection;
