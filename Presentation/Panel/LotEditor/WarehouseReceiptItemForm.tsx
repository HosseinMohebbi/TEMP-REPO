"use client";

import {
  useEffect,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
import { Plus } from "lucide-react";
import type { CreateProductFormData } from "@/Application/Product/DTOs/Input/CreateProductServiceInputDTO";
import { ProductUnitsService } from "@/Application/Attributes/Services/ProductUnitsService";
import { GetAllProductsService } from "@/Application/Products/Services/GetAllProductsService";
import { GetAllStocksService } from "@/Application/Stocks/Services/GetAllStocksService";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import DropDownField from "@/Presentation/Panel/ui/DropDownField";
import InputField from "@/Presentation/Panel/ui/InputField";
import TextAreaField from "@/Presentation/Panel/ui/TextAreaField";
import type {
  WarehouseReceiptProductOption,
  WarehouseReceiptStockOption,
  WarehouseReceiptStoragePositionOption,
  WarehouseReceiptUnitOption,
} from "./warehouseReceiptTypes";

type WarehouseReceiptItemFormProps = {
  state: CreateProductFormData;
  setter: Dispatch<SetStateAction<CreateProductFormData>>;
  products: WarehouseReceiptProductOption[];
  stocks: WarehouseReceiptStockOption[];
  units: WarehouseReceiptUnitOption[];
  storagePositions: WarehouseReceiptStoragePositionOption[];
  isLoadingStoragePositions: boolean;
  onProductsChange: (products: WarehouseReceiptProductOption[]) => void;
  onStocksChange: (stocks: WarehouseReceiptStockOption[]) => void;
  onUnitsChange: (units: WarehouseReceiptUnitOption[]) => void;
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
  units,
  storagePositions,
  isLoadingStoragePositions,
  onProductsChange,
  onStocksChange,
  onUnitsChange,
  onAddToTable,
  onStartNewItem,
}: WarehouseReceiptItemFormProps) {
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);
  const [isLoadingStocks, setIsLoadingStocks] = useState(true);
  const [isLoadingUnits, setIsLoadingUnits] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const selectedStockId = getScalar(state.StockId);

  useEffect(() => {
    let cancelled = false;

    const loadLookups = async () => {
      setIsLoadingProducts(true);
      setIsLoadingStocks(true);
      setIsLoadingUnits(true);
      setLoadError(null);

      const http = new HttpClient();

      try {
        const [productsResult, stocksResult, unitsResult] = await Promise.all([
          new GetAllProductsService(http).GetAll({
            Page: 1,
            PageSize: 100,
          }),
          new GetAllStocksService(http).GetAll({
            Page: 1,
            PageCount: 100,
          }),
          new ProductUnitsService(http).GetAll(),
        ]);

        if (cancelled) {
          return;
        }

        onProductsChange(
          productsResult.Items.map((item) => ({
            id: item.Id,
            name: item.ProductName,
            code: item.ProductCode || "",
          })),
        );
        onStocksChange(
          stocksResult.Items.map((item) => ({
            id: item.Id,
            name: item.Name,
          })),
        );
        onUnitsChange(
          unitsResult.map((item) => ({
            id: item.Id,
            name: item.Name,
            count: item.Count,
          })),
        );
      } catch (error) {
        if (cancelled) {
          return;
        }

        onProductsChange([]);
        onStocksChange([]);
        onUnitsChange([]);
        setLoadError(
          error instanceof Error
            ? error.message
            : "بارگذاری اطلاعات فرم ناموفق بود.",
        );
      } finally {
        if (!cancelled) {
          setIsLoadingProducts(false);
          setIsLoadingStocks(false);
          setIsLoadingUnits(false);
        }
      }
    };

    void loadLookups();

    return () => {
      cancelled = true;
    };
  }, [onProductsChange, onStocksChange, onUnitsChange]);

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
          <DropDownField
            label="واحد"
            name="UnitId"
            placeholder={
              isLoadingUnits ? "در حال بارگذاری..." : "انتخاب واحد"
            }
            options={units.map((unit) => ({
              id: unit.id,
              name: toPersianDigits(unit.name),
            }))}
            state={state}
            setter={setter}
            required
            disabled={isLoadingUnits || units.length === 0}
            validationMessage="انتخاب واحد الزامی است."
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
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
