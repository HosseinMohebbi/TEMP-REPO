"use client";

import {
  useEffect,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
import { Plus } from "lucide-react";
import { ProductColorsService } from "@/Application/Attributes/Services/ProductColorsService";
import { ProductSizeUnitsService } from "@/Application/Attributes/Services/ProductSizeUnitsService";
import type { CreateProductFormData } from "@/Application/Product/DTOs/Input/CreateProductServiceInputDTO";
import { GetAllStocksService } from "@/Application/Stocks/Services/GetAllStocksService";
import { GetProductsListForReceiptService } from "@/Application/Stocks/Services/GetProductsListForReceiptService";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import DropDownField from "@/Presentation/Panel/ui/DropDownField";
import InputField from "@/Presentation/Panel/ui/InputField";
import TextAreaField from "@/Presentation/Panel/ui/TextAreaField";
import type {
  WarehouseReceiptColorOption,
  WarehouseReceiptProductOption,
  WarehouseReceiptSizeUnitOption,
  WarehouseReceiptStockOption,
  WarehouseReceiptStoragePositionOption,
} from "./warehouseReceiptTypes";

type WarehouseReceiptItemFormProps = {
  state: CreateProductFormData;
  setter: Dispatch<SetStateAction<CreateProductFormData>>;
  products: WarehouseReceiptProductOption[];
  stocks: WarehouseReceiptStockOption[];
  storagePositions: WarehouseReceiptStoragePositionOption[];
  colors: WarehouseReceiptColorOption[];
  sizeUnits: WarehouseReceiptSizeUnitOption[];
  isLoadingStoragePositions: boolean;
  formResetKey: number;
  onProductsChange: (products: WarehouseReceiptProductOption[]) => void;
  onStocksChange: (stocks: WarehouseReceiptStockOption[]) => void;
  onColorsChange: (colors: WarehouseReceiptColorOption[]) => void;
  onSizeUnitsChange: (sizeUnits: WarehouseReceiptSizeUnitOption[]) => void;
  onAddToTable: () => void;
  onStartNewItem: () => void;
};

function getScalar(value: CreateProductFormData[string] | undefined): string {
  if (value == null || typeof value === "object") {
    return "";
  }

  return String(value);
}

export function WarehouseReceiptItemForm({
  state,
  setter,
  products,
  stocks,
  storagePositions,
  colors,
  sizeUnits,
  isLoadingStoragePositions,
  formResetKey,
  onProductsChange,
  onStocksChange,
  onColorsChange,
  onSizeUnitsChange,
  onAddToTable,
  onStartNewItem,
}: WarehouseReceiptItemFormProps) {
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);
  const [isLoadingStocks, setIsLoadingStocks] = useState(true);
  const [isLoadingColors, setIsLoadingColors] = useState(true);
  const [isLoadingSizeUnits, setIsLoadingSizeUnits] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const selectedStockId = getScalar(state.StockId);

  useEffect(() => {
    let cancelled = false;

    const loadLookups = async () => {
      setIsLoadingProducts(true);
      setIsLoadingStocks(true);
      setIsLoadingColors(true);
      setIsLoadingSizeUnits(true);
      setLoadError(null);

      const http = new HttpClient();

      try {
        const [productsResult, stocksResult, colorsResult, sizeUnitsResult] =
          await Promise.all([
            new GetProductsListForReceiptService(http).GetAll(),
            new GetAllStocksService(http).GetAll({
              Page: 1,
              PageCount: 100,
            }),
            new ProductColorsService(http).GetAll(),
            new ProductSizeUnitsService(http).GetAll(),
          ]);

        if (cancelled) {
          return;
        }

        onProductsChange(
          productsResult.Items.map((item) => ({
            id: item.Id,
            name: item.Name,
            code: item.ProductCode || String(item.Id),
            productUnit: item.ProductUnit,
            productUnitCount: item.ProductUnitCount,
          })),
        );
        onStocksChange(
          stocksResult.Items.map((item) => ({
            id: item.Id,
            name: item.Name,
          })),
        );
        onColorsChange(
          colorsResult.map((item) => ({
            id: item.Id,
            name: item.Name,
          })),
        );
        onSizeUnitsChange(
          sizeUnitsResult.map((item) => ({
            id: item.Id,
            name: item.Name,
          })),
        );
      } catch (error) {
        if (cancelled) {
          return;
        }

        onProductsChange([]);
        onStocksChange([]);
        onColorsChange([]);
        onSizeUnitsChange([]);
        setLoadError(
          error instanceof Error
            ? error.message
            : "بارگذاری اطلاعات فرم ناموفق بود.",
        );
      } finally {
        if (!cancelled) {
          setIsLoadingProducts(false);
          setIsLoadingStocks(false);
          setIsLoadingColors(false);
          setIsLoadingSizeUnits(false);
        }
      }
    };

    void loadLookups();

    return () => {
      cancelled = true;
    };
  }, [onProductsChange, onStocksChange, onColorsChange, onSizeUnitsChange]);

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

      {loadError ? (
        <p className="mb-3 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
          {loadError}
        </p>
      ) : null}

      <div key={formResetKey} className="space-y-3">
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5">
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
          />
          <InputField
            label="کد کالا"
            name="ProductCode"
            placeholder="کد کالا"
            state={state}
            setter={setter}
            disabled
          />
          <DropDownField
            label="نام انبار"
            name="StockId"
            placeholder={
              isLoadingStocks ? "در حال بارگذاری..." : "انتخاب انبار..."
            }
            options={stocks.map((stock) => ({
              id: stock.id,
              name: toPersianDigits(stock.name),
            }))}
            state={state}
            setter={setter}
            required
            disabled={isLoadingStocks || stocks.length === 0}
            validationMessage="انتخاب انبار الزامی است."
          />
          <DropDownField
            label="موقعیت انبارش"
            name="StoragePositionId"
            placeholder={
              !selectedStockId
                ? "ابتدا انبار را انتخاب کنید"
                : isLoadingStoragePositions
                  ? "در حال بارگذاری..."
                  : storagePositions.length === 0
                    ? "موقعیتی یافت نشد"
                    : "انتخاب موقعیت..."
            }
            options={storagePositions.map((position) => ({
              id: position.id,
              name: toPersianDigits(position.name),
            }))}
            state={state}
            setter={setter}
            required
            disabled={
              !selectedStockId ||
              isLoadingStoragePositions ||
              storagePositions.length === 0
            }
            validationMessage="انتخاب موقعیت انبارش الزامی است."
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
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          <DropDownField
            label="رنگ"
            name="ColorId"
            placeholder={
              isLoadingColors ? "در حال بارگذاری..." : "انتخاب رنگ..."
            }
            options={colors.map((color) => ({
              id: color.id,
              name: toPersianDigits(color.name),
            }))}
            state={state}
            setter={setter}
            required
            disabled={isLoadingColors || colors.length === 0}
            validationMessage="انتخاب رنگ الزامی است."
          />
          <DropDownField
            label="سایز"
            name="SizeUnitId"
            placeholder={
              isLoadingSizeUnits ? "در حال بارگذاری..." : "انتخاب سایز..."
            }
            options={sizeUnits.map((sizeUnit) => ({
              id: sizeUnit.id,
              name: toPersianDigits(sizeUnit.name),
            }))}
            state={state}
            setter={setter}
            required
            disabled={isLoadingSizeUnits || sizeUnits.length === 0}
            validationMessage="انتخاب سایز الزامی است."
          />
          <InputField
            label="تعداد قلم دریافتی"
            name="ReceivedItemCount"
            placeholder="۰"
            state={state}
            setter={setter}
            required
            disabled
            validationMessage="تعداد قلم دریافتی الزامی است."
          />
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
