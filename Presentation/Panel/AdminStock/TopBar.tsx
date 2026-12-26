"use client";

import type { FormEvent } from "react";
import ExcelExportButton from "@/Presentation/Panel/AdminStock/ExcelExportButton";

const fieldClassName =
  "mt-1.5 w-full rounded-xl border border-border bg-white px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-brand";

type TopBarProps = {
  searchQuery?: string;
  pageCount?: number;
};

const TopBar = ({ searchQuery = "", pageCount = 10 }: TopBarProps) => {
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
      key={`${searchQuery}-${pageCount}`}
      className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end"
    >
      <input type="hidden" name="page" value="1" />
      <input type="hidden" name="pageCount" value={String(pageCount)} />

      <label className="block text-sm font-medium text-foreground">
        جستجوی کالا
        <input
          type="text"
          name="searchQuery"
          defaultValue={searchQuery}
          placeholder="نام کالا، کد کالا یا بارکد"
          className={fieldClassName}
        />
      </label>

      <div className="flex items-end gap-2">
        <button
          type="submit"
          className="inline-flex h-[42px] items-center justify-center rounded-xl bg-brand px-4 text-sm font-bold text-white transition-colors hover:bg-brand-dark"
        >
          اعمال
        </button>
        <ExcelExportButton />
      </div>
    </form>
  );
};

export default TopBar;
