"use client";

import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import { Plus } from "lucide-react";
import type { CreateProductFormData } from "@/Application/Product/DTOs/Input/CreateProductServiceInputDTO";
import { ProductColorsService } from "@/Application/Attributes/Services/ProductColorsService";
import { ProductSizeUnitsService } from "@/Application/Attributes/Services/ProductSizeUnitsService";
import { GetProductUnitsListService } from "@/Application/Product/Services/GetProductUnitsListService";
import { GetProviderStocksService } from "@/Application/Stocks/Services/GetProviderStocksService";
import { GetProductsListForReceiptService } from "@/Application/Stocks/Services/GetProductsListForReceiptService";
import { GetStockStoragePositionsService } from "@/Application/Stocks/Services/GetStockStoragePositionsService";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import DropDownField from "@/Presentation/Panel/ui/DropDownField";
import InputField from "@/Presentation/Panel/ui/InputField";
import TextAreaField from "@/Presentation/Panel/ui/TextAreaField";
import type { WarehouseReceiptProductOption } from "./warehouseReceiptTypes";

type DropdownOption = {
  id: number;
  name: string;
};

type WarehouseReceiptItemFormProps = {
  state: CreateProductFormData;
  setter: Dispatch<SetStateAction<CreateProductFormData>>;
  products: WarehouseReceiptProductOption[];
  onProductsChange: (products: WarehouseReceiptProductOption[]) => void;
  onAddToTable: () => void;
  onStartNewItem: () => void;
  showError?: boolean;
  fieldsResetKey?: number;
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
  onProductsChange,
  onAddToTable,
  onStartNewItem,
  showError = false,
  fieldsResetKey = 0,
}: WarehouseReceiptItemFormProps) {
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);
  const [productsError, setProductsError] = useState<string | null>(null);
  const [stockOptions, setStockOptions] = useState<DropdownOption[]>([]);
  const [isLoadingStocks, setIsLoadingStocks] = useState(true);
  const [stocksError, setStocksError] = useState<string | null>(null);
  const [storageOptions, setStorageOptions] = useState<DropdownOption[]>([]);
  const [isLoadingPositions, setIsLoadingPositions] = useState(false);
  const [colorOptions, setColorOptions] = useState<DropdownOption[]>([]);
  const [isLoadingColors, setIsLoadingColors] = useState(true);
  const [sizeOptions, setSizeOptions] = useState<DropdownOption[]>([]);
  const [isLoadingSizes, setIsLoadingSizes] = useState(true);
  const [isLoadingUnits, setIsLoadingUnits] = useState(false);

  const stockId = Number(getScalar(state.StockId));
  const hasValidStock = Number.isFinite(stockId) && stockId > 0;
  const visibleStorageOptions = hasValidStock ? storageOptions : [];
  const productId = Number(getScalar(state.ProductId));
  const hasValidProduct = Number.isFinite(productId) && productId > 0;

  useEffect(() => {
    let cancelled = false;

    const loadProducts = async () => {
      setIsLoadingProducts(true);
      setProductsError(null);

      try {
        const result = await new GetProductsListForReceiptService(
          new HttpClient(),
        ).GetAll();

        if (cancelled) {
          return;
        }

        onProductsChange(
          result.Items.map((item) => ({
            id: item.Id,
            name: item.Name,
            code: item.ProductCode,
            productUnit: item.ProductUnit,
            productUnitCount: item.ProductUnitCount,
          })),
        );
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

  useEffect(() => {
    let cancelled = false;

    const loadStocks = async () => {
      setIsLoadingStocks(true);
      setStocksError(null);

      try {
        const result = await new GetProviderStocksService(
          new HttpClient(),
        ).GetAll();

        if (cancelled) {
          return;
        }

        setStockOptions(
          result.Items.map((item) => ({
            id: item.Id,
            name: item.Name,
          })),
        );
      } catch (loadError) {
        if (cancelled) {
          return;
        }

        setStockOptions([]);
        setStocksError(
          loadError instanceof Error
            ? loadError.message
            : "بارگذاری لیست انبارها ناموفق بود.",
        );
      } finally {
        if (!cancelled) {
          setIsLoadingStocks(false);
        }
      }
    };

    void loadStocks();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;

    const loadColors = async () => {
      setIsLoadingColors(true);

      try {
        const result = await new ProductColorsService(new HttpClient()).GetAll(
          true,
        );

        if (cancelled) {
          return;
        }

        setColorOptions(
          result.map((item) => ({
            id: item.Id,
            name: item.Name,
          })),
        );
      } catch {
        if (!cancelled) {
          setColorOptions([]);
        }
      } finally {
        if (!cancelled) {
          setIsLoadingColors(false);
        }
      }
    };

    void loadColors();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;

    const loadSizes = async () => {
      setIsLoadingSizes(true);

      try {
        const result = await new ProductSizeUnitsService(
          new HttpClient(),
        ).GetAll(true);

        if (cancelled) {
          return;
        }

        setSizeOptions(
          result.map((item) => ({
            id: item.Id,
            name: item.Name,
          })),
        );
      } catch {
        if (!cancelled) {
          setSizeOptions([]);
        }
      } finally {
        if (!cancelled) {
          setIsLoadingSizes(false);
        }
      }
    };

    void loadSizes();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!hasValidProduct) {
      setIsLoadingUnits(false);
      return;
    }

    let cancelled = false;

    const loadUnit = async () => {
      setIsLoadingUnits(true);

      try {
        const result = await new GetProductUnitsListService(
          new HttpClient(),
        ).GetByProductId(productId);

        if (cancelled) {
          return;
        }

        setter((previous) => ({
          ...previous,
          ProductUnit: result.Unit.Id > 0 ? result.Unit.Id : "",
          ProductUnitName: result.Unit.Name,
        }));
      } catch {
        if (!cancelled) {
          setter((previous) => ({
            ...previous,
            ProductUnit: "",
            ProductUnitName: "",
          }));
        }
      } finally {
        if (!cancelled) {
          setIsLoadingUnits(false);
        }
      }
    };

    void loadUnit();

    return () => {
      cancelled = true;
    };
  }, [hasValidProduct, productId, setter]);

  useEffect(() => {
    if (!hasValidStock) {
      return;
    }

    let cancelled = false;

    const loadPositions = async () => {
      setIsLoadingPositions(true);

      try {
        const result = await new GetStockStoragePositionsService(
          new HttpClient(),
        ).GetByStockId(stockId);

        if (cancelled) {
          return;
        }

        setStorageOptions(
          result.Items.map((item) => ({
            id: item.Id,
            name: item.Name,
          })),
        );
      } catch {
        if (!cancelled) {
          setStorageOptions([]);
        }
      } finally {
        if (!cancelled) {
          setIsLoadingPositions(false);
        }
      }
    };

    void loadPositions();

    return () => {
      cancelled = true;
    };
  }, [hasValidStock, stockId]);

  const setStateWithLabels: Dispatch<SetStateAction<CreateProductFormData>> = (
    action,
  ) => {
    setter((previous) => {
      const next = typeof action === "function" ? action(previous) : action;

      const nextStockId = getScalar(next.StockId);
      const nextPositionId = getScalar(next.StoragePositionId);
      const nextColorId = getScalar(next.ColorId);
      const nextSizeUnitId = getScalar(next.SizeUnitId);

      const selectedStock = stockOptions.find(
        (stock) => String(stock.id) === nextStockId,
      );
      const selectedPosition = visibleStorageOptions.find(
        (position) => String(position.id) === nextPositionId,
      );
      const selectedColor = colorOptions.find(
        (color) => String(color.id) === nextColorId,
      );
      const selectedSize = sizeOptions.find(
        (size) => String(size.id) === nextSizeUnitId,
      );

      return {
        ...next,
        StockName: selectedStock?.name ?? "",
        StoragePosition: selectedPosition?.name ?? "",
        ColorName: selectedColor?.name ?? "",
        SizeUnitName: selectedSize?.name ?? "",
      };
    });
  };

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

      {stocksError ? (
        <p className="mb-3 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
          {stocksError}
        </p>
      ) : null}

      <div key={fieldsResetKey} className="space-y-3">
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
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
            setter={setStateWithLabels}
            required
            showError={showError}
            disabled={isLoadingProducts || products.length === 0}
            validationMessage="انتخاب کالا الزامی است."
          />
          <InputField
            label="کد کالا"
            name="ProductCode"
            placeholder="کد کالا"
            state={state}
            setter={setStateWithLabels}
            disabled
          />
          <DropDownField
            label="نام انبار"
            name="StockId"
            placeholder={
              isLoadingStocks
                ? "در حال بارگذاری..."
                : stockOptions.length === 0
                  ? "انباری یافت نشد"
                  : "انتخاب انبار"
            }
            options={stockOptions.map((stock) => ({
              id: stock.id,
              name: toPersianDigits(stock.name),
            }))}
            state={state}
            setter={setStateWithLabels}
            required
            showError={showError}
            disabled={isLoadingStocks || stockOptions.length === 0}
            validationMessage="انتخاب انبار الزامی است."
          />
          <DropDownField
            label="موقعیت انبارش"
            name="StoragePositionId"
            placeholder={
              !hasValidStock
                ? "ابتدا انبار را انتخاب کنید"
                : isLoadingPositions
                  ? "در حال بارگذاری..."
                  : visibleStorageOptions.length === 0
                    ? "موقعیتی یافت نشد"
                    : "انتخاب موقعیت انبارش"
            }
            options={visibleStorageOptions.map((position) => ({
              id: position.id,
              name: toPersianDigits(position.name),
            }))}
            state={state}
            setter={setStateWithLabels}
            required
            showError={showError}
            disabled={
              !hasValidStock ||
              isLoadingPositions ||
              visibleStorageOptions.length === 0
            }
            validationMessage="انتخاب موقعیت انبارش الزامی است."
          />
          <InputField
            label="تعداد"
            name="Quantity"
            placeholder="۰"
            state={state}
            setter={setStateWithLabels}
            required
            showError={showError}
            validationMessage="تعداد باید بیشتر از صفر باشد."
            validationFunction={(value) => {
              const parsed = Number(value);
              return Number.isFinite(parsed) && parsed > 0;
            }}
          />
          <DropDownField
            label="رنگ"
            name="ColorId"
            placeholder={
              isLoadingColors
                ? "در حال بارگذاری..."
                : colorOptions.length === 0
                  ? "رنگی یافت نشد"
                  : "انتخاب رنگ"
            }
            options={colorOptions.map((color) => ({
              id: color.id,
              name: toPersianDigits(color.name),
            }))}
            state={state}
            setter={setStateWithLabels}
            required
            showError={showError}
            disabled={isLoadingColors || colorOptions.length === 0}
            validationMessage="انتخاب رنگ الزامی است."
          />
          <DropDownField
            label="سایز"
            name="SizeUnitId"
            placeholder={
              isLoadingSizes
                ? "در حال بارگذاری..."
                : sizeOptions.length === 0
                  ? "سایزی یافت نشد"
                  : "انتخاب سایز"
            }
            options={sizeOptions.map((size) => ({
              id: size.id,
              name: toPersianDigits(size.name),
            }))}
            state={state}
            setter={setStateWithLabels}
            required
            showError={showError}
            disabled={isLoadingSizes || sizeOptions.length === 0}
            validationMessage="انتخاب سایز الزامی است."
          />
          <InputField
            label="واحد"
            name="ProductUnitName"
            placeholder={
              !hasValidProduct
                ? "ابتدا کالا را انتخاب کنید"
                : isLoadingUnits
                  ? "در حال بارگذاری..."
                  : "واحد کالا"
            }
            state={state}
            setter={setStateWithLabels}
            disabled
          />
        </div>

        <InputField
          label="سقف تعداد در هر سفارش"
          name="MaxPerOrder"
          placeholder="۰"
          state={state}
          setter={setStateWithLabels}
          className="sm:max-w-xs"
        />

        <TextAreaField
          label="توضیحات"
          name="ItemDescription"
          placeholder="توضیحات قلم"
          state={state}
          setter={setStateWithLabels}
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
