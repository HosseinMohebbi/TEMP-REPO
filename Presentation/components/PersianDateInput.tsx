"use client";

import DatePicker, { DateObject } from "react-multi-date-picker";
import gregorian from "react-date-object/calendars/gregorian";
import persian from "react-date-object/calendars/persian";
import gregorian_en from "react-date-object/locales/gregorian_en";
import persian_fa from "react-date-object/locales/persian_fa";

type PersianDateInputProps = {
  value: string;
  onChange: (value: string) => void;
  className?: string;
  placeholder?: string;
  disabled?: boolean;
  id?: string;
};

function toPickerValue(value: string): DateObject | undefined {
  if (!value) {
    return undefined;
  }

  const parsed = new DateObject({
    date: value,
    format: "YYYY-MM-DD",
    calendar: gregorian,
    locale: gregorian_en,
  });

  if (!parsed.isValid) {
    return undefined;
  }

  return parsed.convert(persian, persian_fa);
}

function toGregorianInput(date: DateObject | null): string {
  if (!date?.isValid) {
    return "";
  }

  // Keep Latin digits so API helpers like dateInputToIso can parse the value.
  return date.convert(gregorian, gregorian_en).format("YYYY-MM-DD");
}

export function PersianDateInput({
  value,
  onChange,
  className,
  placeholder = "تاریخ را انتخاب کنید",
  disabled = false,
  id,
}: PersianDateInputProps) {
  return (
    <DatePicker
      id={id}
      value={toPickerValue(value)}
      onChange={(date) => {
        if (!date || Array.isArray(date)) {
          onChange("");
          return;
        }

        onChange(toGregorianInput(date));
      }}
      calendar={persian}
      locale={persian_fa}
      format="YYYY/MM/DD"
      calendarPosition="bottom-right"
      containerClassName="rmdp-persian-input w-full"
      inputClass={className}
      placeholder={placeholder}
      disabled={disabled}
      editable={false}
      portal
      zIndex={200}
    />
  );
}
