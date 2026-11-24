"use client";

import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import { Plus } from "lucide-react";
import type { CreateProductFormData } from "@/Application/Product/DTOs/Input/CreateProductServiceInputDTO";
import { GetAllProductsService } from "@/Application/Products/Services/GetAllProductsService";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import DropDownField from "@/Presentation/Panel/ui/DropDownField";
import InputField from "@/Presentation/Panel/ui/InputField";
import TextAreaField from "@/Presentation/Panel/ui/TextAreaField";
import {
  UNIT_OPTIONS,
  type WarehouseReceiptProductOption,
} from "./warehouseReceiptTypes";

type WarehouseReceiptItemFormProps = {
  state: CreateProductFormData;
  setter: Dispatch<SetStateAction<CreateProductFormData>>;
  products: WarehouseReceiptProductOption[];
  onProductsChange: (products: WarehouseReceiptProductOption[]) => void;
  onAddToTable: () => void;
  onStartNewItem: () => void;
};

export function WarehouseReceiptItemForm({
  state,
  setter,
  products,
  onProductsChange,
  onAddToTable,
  onStartNewItem,
}: WarehouseReceiptItemFormProps) {
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);
  const [productsError, setProductsError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const loadProducts = async () => {
      setIsLoadingProducts(true);
      setProductsError(null);

      try {
        const result = await new GetAllProductsService(new HttpClient()).GetAll(
          {
            Page: 1,
            PageSize: 100,
          },
        );

        if (cancelled) {
          return;
        }

        const nextProducts = result.Items.map((item) => ({
          id: item.Id,
          name: item.ProductName,
          code: String(item.Id),
        }));

        onProductsChange(nextProducts);
      } catch (loadError) {
        if (cancelled) {
          return;
        }

        onProductsChange([]);
        setProductsError(
          loadError instanceof Error
            ? loadError.message
            : "بارگذاری لیست کالاها ناموفق بود.",
        );
      } finally {
        if (!cancelled) {
          setIsLoadingProducts(false);
        }
      }
    };

    void loadProducts();

    return () => {
      cancelled = true;
    };
  }, [onProductsChange]);

  return (
    <section className="rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-base font-bold text-foreground sm:text-lg">
          اقلام رسید انبار
        </h2>
        <button
          type="button"
          onClick={onStartNewItem}
          className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-brand-soft px-3 py-1.5 text-xs font-bold text-brand transition-colors hover:bg-brand/15"
        >
          <Plus className="size-3.5" aria-hidden strokeWidth={2.2} />
          کالا
        </button>
      </div>

      {productsError ? (
        <p className="mb-3 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
          {productsError}
        </p>
      ) : null}

      <div className="space-y-3">
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
          <DropDownField
            label="انتخاب کالا"
            name="ProductId"
            placeholder={
              isLoadingProducts ? "در حال بارگذاری..." : "انتخاب کالا..."
            }
            options={products.map((product) => ({
              id: product.id,
              name: toPersianDigits(product.name),
            }))}
            state={state}
            setter={setter}
            required
            disabled={isLoadingProducts || products.length === 0}
            validationMessage="انتخاب کالا الزامی است."
            className="2xl:col-span-1"
          />
          <InputField
            label="کد کالا"
            name="ProductCode"
            placeholder="کد کالا"
            state={state}
            setter={setter}
            disabled
          />
          <InputField
            label="نام انبار"
            name="StockName"
            placeholder="نام انبار"
            state={state}
            setter={setter}
            required
            validationMessage="نام انبار الزامی است."
          />
          <InputField
            label="موقعیت انبارش"
            name="StoragePosition"
            placeholder="A-03-12"
            state={state}
            setter={setter}
            required
            validationMessage="موقعیت انبارش الزامی است."
          />
          <InputField
            label="تعداد"
            name="Quantity"
            placeholder="۰"
            state={state}
            setter={setter}
            required
            validationMessage="تعداد باید بیشتر از صفر باشد."
            validationFunction={(value) => {
              const parsed = Number(value);
              return Number.isFinite(parsed) && parsed > 0;
            }}
          />
          <DropDownField
            label="واحد"
            name="UnitId"
            placeholder="انتخاب واحد"
            options={[...UNIT_OPTIONS]}
            state={state}
            setter={setter}
            required
            validationMessage="انتخاب واحد الزامی است."
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          <div className="flex flex-col gap-1.5 sm:col-span-2 xl:col-span-1">
            <span className="text-sm font-medium text-foreground">
              تعداد قلم دریافتی
              <span className="text-red-500"> *</span>
            </span>
            <div className="grid grid-cols-2 gap-2 [&_label]:gap-0 [&_label>span:first-child]:hidden">
              <InputField
                label="مقدار اول"
                name="ReceivedItemCount"
                placeholder="۰"
                state={state}
                setter={setter}
                required
                validationMessage="الزامی"
              />
              <InputField
                label="مقدار دوم"
                name="ReceivedItemCountSecondary"
                placeholder="۰"
                state={state}
                setter={setter}
                required
                validationMessage="الزامی"
              />
            </div>
          </div>

          <InputField
            label="سقف تعداد در هر سفارش"
            name="MaxPerOrder"
            placeholder="۰"
            state={state}
            setter={setter}
          />
        </div>

        <TextAreaField
          label="توضیحات"
          name="ItemDescription"
          placeholder="توضیحات قلم"
          state={state}
          setter={setter}
        />

        <div className="flex justify-start pt-1">
          <button
            type="button"
            onClick={onAddToTable}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-brand bg-white px-4 py-2.5 text-sm font-medium text-brand transition-colors hover:bg-brand-soft sm:w-auto"
          >
            <Plus className="size-4" aria-hidden strokeWidth={2} />
            افزودن به جدول
          </button>
        </div>
      </div>
    </section>
  );
}
