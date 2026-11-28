"use client";

import type { SelectHTMLAttributes } from "react";

type FilterSelectProps = {
  label: string;
  name: string;
  placeholder: string;
  options: Array<{ value: string; label: string }>;
  defaultValue?: string;
} & Omit<SelectHTMLAttributes<HTMLSelectElement>, "name" | "defaultValue">;

const fieldClassName =
  "mt-1.5 w-full appearance-none rounded-xl border border-border bg-white bg-[length:1rem] bg-[left_0.85rem_center] bg-no-repeat px-3.5 py-2.5 pe-3.5 ps-10 text-sm text-foreground outline-none transition-colors focus:border-brand";

const FilterSelect = ({
  label,
  name,
  placeholder,
  options,
  defaultValue = "",
  ...props
}: FilterSelectProps) => {
  return (
    <label className="block text-sm font-medium text-foreground">
      {label}
      <select
        name={name}
        defaultValue={defaultValue}
        className={fieldClassName}
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%236b7280' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
        }}
        onChange={(event) => {
          event.currentTarget.form?.requestSubmit();
        }}
        {...props}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
};

export default FilterSelect;
