"use client";

import {
  useEffect,
  useMemo,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
import { useRouter } from "next/navigation";
import type { CreateProductFormData } from "@/Application/Product/DTOs/Input/CreateProductServiceInputDTO";
import { GetOrderService } from "@/Application/Orders/Services/GetOrderService";
import { GetProductAllColorsAndSizesService } from "@/Application/Products/Services/GetProductAllColorsAndSizesService";
import { GetProductStoragePositionsService } from "@/Application/Products/Services/GetProductStoragePositionsService";
import { GetProductStocksListService } from "@/Application/Products/Services/GetProductStocksListService";
import { AddProductToOutboundService } from "@/Application/Stocks/Services/AddProductToOutboundService";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import CustomButton from "@/Presentation/Panel/StockOutbound/CustomButton";
import DropDownField from "@/Presentation/Panel/ui/DropDownField";
import InputField from "@/Presentation/Panel/ui/InputField";

type BarcodeInputsProps = {
  orderId: number;
};

type StoragePositionRow = {
  id: number;
  name: string;
  stockId: number;
  stockName: string;
  count: number;
};

type ColorOption = {
  id: number;
  name: string;
  sizes: Array<{ id: number; name: string }>;
};

const INITIAL_FORM: CreateProductFormData = {
  Barcode: "",
  StockId: "",
  StoragePositionId: "",
  ColorId: "",
  SizeUnitId: "",
  Count: "",
};

const BarcodeInputs = ({ orderId }: BarcodeInputsProps) => {
  const router = useRouter();
  const [formState, setFormState] =
    useState<CreateProductFormData>(INITIAL_FORM);
  const [productId, setProductId] = useState<number | null>(null);
  const [providerId, setProviderId] = useState<number | null>(null);
  const [productName, setProductName] = useState("");
  const [storageRows, setStorageRows] = useState<StoragePositionRow[]>([]);
  const [colorOptions, setColorOptions] = useState<ColorOption[]>([]);
  const [isChecking, setIsChecking] = useState(false);
  const [isLoadingPositions, setIsLoadingPositions] = useState(false);
  const [isLoadingColors, setIsLoadingColors] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const colorIdValue = formState.ColorId;
  const colorId =
    typeof colorIdValue === "number" && Number.isFinite(colorIdValue)
      ? colorIdValue
      : 0;
  const sizeUnitIdValue = formState.SizeUnitId;
  const sizeUnitId =
    typeof sizeUnitIdValue === "number" && Number.isFinite(sizeUnitIdValue)
      ? sizeUnitIdValue
      : -1;
  const stockIdValue = formState.StockId;
  const stockId =
    typeof stockIdValue === "number" && Number.isFinite(stockIdValue)
      ? stockIdValue
      : 0;

  const sizeOptions =
    colorOptions.find((color) => color.id === colorId)?.sizes ?? [];

  const stockOptions = useMemo(() => {
    const byStock = new Map<number, { id: number; name: string; count: number }>();

    for (const row of storageRows) {
      const current = byStock.get(row.stockId);
      if (!current) {
        byStock.set(row.stockId, {
          id: row.stockId,
          name: row.stockName,
          count: row.count,
        });
        continue;
      }

      current.count += row.count;
    }

    return Array.from(byStock.values()).map((item) => ({
      id: item.id,
      name: `${item.name} — موجودی ${toPersianDigits(item.count)}`,
    }));
  }, [storageRows]);

  const storageOptions = useMemo(
    () =>
      storageRows
        .filter((row) => row.stockId === stockId)
        .map((row) => ({
          id: row.id,
          name: `${row.name} (${toPersianDigits(row.count)})`,
        })),
    [storageRows, stockId],
  );

  const canSelectStock = storageRows.length > 0 && !isLoadingPositions;
  const canSelectPositions =
    canSelectStock && stockId > 0 && storageOptions.length > 0;

  const setFormStateWithCascade: Dispatch<
    SetStateAction<CreateProductFormData>
  > = (updater) => {
    setFormState((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      let result = next;

      if (prev.ColorId !== next.ColorId) {
        result = {
          ...result,
          SizeUnitId: "",
          StockId: "",
          StoragePositionId: "",
        };
      }

      if (prev.SizeUnitId !== next.SizeUnitId) {
        result = {
          ...result,
          StockId: "",
          StoragePositionId: "",
        };
      }

      if (prev.StockId !== next.StockId) {
        result = {
          ...result,
          StoragePositionId: "",
        };
      }

      return result;
    });
  };

  useEffect(() => {
    if (
      productId == null ||
      providerId == null ||
      !Number.isFinite(providerId) ||
      providerId <= 0
    ) {
      return;
    }

    let cancelled = false;

    const loadColorsAndSizes = async () => {
      await Promise.resolve();
      if (cancelled) {
        return;
      }

      setIsLoadingColors(true);
      setColorOptions([]);
      setError(null);

      try {
        const result = await new GetProductAllColorsAndSizesService(
          new HttpClient(),
        ).GetAllColorsAndSizes({
          ProductId: productId,
          ProviderId: providerId,
        });

        if (cancelled) {
          return;
        }

        const mapped = (result.Colors ?? [])
          .filter((color) => Number.isFinite(color.Id) && color.Id > 0)
          .map((color) => ({
            id: color.Id,
            name:
              color.Count > 0
                ? `${color.Name} (${toPersianDigits(color.Count)})`
                : color.Name,
            sizes: (color.Sizes ?? [])
              .filter((size) => Number.isFinite(size.Id) && size.Id >= 0)
              .map((size) => ({
                id: size.Id,
                name:
                  size.Count > 0
                    ? `${size.Name} (${toPersianDigits(size.Count)})`
                    : size.Name,
              })),
          }));

        setColorOptions(mapped);
      } catch (loadError) {
        if (cancelled) {
          return;
        }

        setColorOptions([]);
        setError(
          loadError instanceof Error
            ? loadError.message
            : "دریافت رنگ و سایز ناموفق بود.",
        );
      } finally {
        if (!cancelled) {
          setIsLoadingColors(false);
        }
      }
    };

    void loadColorsAndSizes();

    return () => {
      cancelled = true;
    };
  }, [productId, providerId]);

  useEffect(() => {
    if (productId == null || colorId <= 0 || sizeUnitId < 0) {
      return;
    }

    let cancelled = false;

    const loadStoragePositions = async () => {
      await Promise.resolve();
      if (cancelled) {
        return;
      }

      setIsLoadingPositions(true);
      setStorageRows([]);
      setError(null);

      try {
        const result = await new GetProductStoragePositionsService(
          new HttpClient(),
        ).GetByProductColorSize({
          ProductId: productId,
          ColorId: colorId,
          SizeUnitId: sizeUnitId,
        });

        if (cancelled) {
          return;
        }

        setStorageRows(
          result.StoragePositions.map((item) => ({
            id: item.StoragePositionId,
            name: item.StoragePositionName,
            stockId: item.StockId,
            stockName: item.StockName,
            count: item.Count,
          })),
        );
      } catch (loadError) {
        if (cancelled) {
          return;
        }

        setStorageRows([]);
        setError(
          loadError instanceof Error
            ? loadError.message
            : "دریافت موقعیت‌های انبار ناموفق بود.",
        );
      } finally {
        if (!cancelled) {
          setIsLoadingPositions(false);
        }
      }
    };

    void loadStoragePositions();

    return () => {
      cancelled = true;
    };
  }, [productId, colorId, sizeUnitId]);

  const handleCheckBarcode = async () => {
    const barcodeValue = formState.Barcode;
    const barcode = typeof barcodeValue === "string" ? barcodeValue.trim() : "";

    if (!barcode) {
      setError("بارکد / کد کالا را وارد کنید.");
      return;
    }

    setIsChecking(true);
    setError(null);
    setFeedback(null);
    setStorageRows([]);
    setColorOptions([]);
    setProviderId(null);
    setFormState((prev) => ({
      ...prev,
      StockId: "",
      StoragePositionId: "",
      ColorId: "",
      SizeUnitId: "",
    }));

    try {
      const http = new HttpClient();
      const [stocksResult, orderResult] = await Promise.all([
        new GetProductStocksListService(http).GetByBarcode({
          ProductBarcode: barcode,
        }),
        new GetOrderService(http).GetById({ OrderId: orderId }),
      ]);

      const matchingItems = orderResult.Items.filter(
        (item) => item.ProductId === stocksResult.ProductId,
      );
      const matchedItem = matchingItems[0] ?? null;
      const nextProviderId = matchedItem?.ProviderId ?? 0;

      setProductId(stocksResult.ProductId);
      setProductName(stocksResult.ProductName);
      setProviderId(
        Number.isFinite(nextProviderId) && nextProviderId > 0
          ? nextProviderId
          : null,
      );
      setFormState((prev) => ({
        ...prev,
        ColorId:
          matchedItem && matchedItem.ColorId > 0 ? matchedItem.ColorId : "",
        SizeUnitId:
          matchedItem && matchedItem.SizeUnitId >= 0
            ? matchedItem.SizeUnitId
            : "",
      }));
      setFeedback(`کالا «${stocksResult.ProductName}» پیدا شد.`);

      if (!matchedItem) {
        setError("این کالا در اقلام سفارش یافت نشد.");
      }
    } catch (checkError) {
      setProductId(null);
      setProviderId(null);
      setProductName("");
      setStorageRows([]);
      setError(
        checkError instanceof Error
          ? checkError.message
          : "بررسی بارکد ناموفق بود.",
      );
    } finally {
      setIsChecking(false);
    }
  };

  const handleSubmit = async () => {
    const countValue = formState.Count;
    const count =
      typeof countValue === "string" || typeof countValue === "number"
        ? Number(countValue)
        : NaN;
    const storagePositionIdValue = formState.StoragePositionId;
    const storagePositionId =
      typeof storagePositionIdValue === "number" &&
      Number.isFinite(storagePositionIdValue)
        ? storagePositionIdValue
        : 0;

    if (!productId) {
      setError("ابتدا بارکد را بررسی کنید.");
      return;
    }

    if (colorId <= 0) {
      setError("رنگ را انتخاب کنید.");
      return;
    }

    if (sizeUnitId < 0) {
      setError("سایز را انتخاب کنید.");
      return;
    }

    if (stockId <= 0) {
      setError("انبار را انتخاب کنید.");
      return;
    }

    if (storagePositionId <= 0) {
      setError("موقعیت انبارش را انتخاب کنید.");
      return;
    }

    if (!Number.isFinite(count) || count <= 0) {
      setError("تعداد باید بیشتر از صفر باشد.");
      return;
    }

    setIsSubmitting(true);
    setError(null);
    setFeedback(null);

    try {
      const result = await new AddProductToOutboundService(
        new HttpClient(),
      ).Add({
        OrderId: orderId,
        ProductId: productId,
        Count: count,
        StockId: stockId,
        StoragePositionId: storagePositionId,
        ColorId: colorId,
        SizeUnitId: sizeUnitId,
      });

      setFeedback(result.Message);
      setFormState(INITIAL_FORM);
      setProductId(null);
      setProviderId(null);
      setProductName("");
      setStorageRows([]);
      setColorOptions([]);
      router.refresh();
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "ثبت کالا در خروج انبار ناموفق بود.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5">
      <h2 className="mb-4 text-base font-bold text-foreground sm:text-lg">
        اسکن و ثبت کالا
      </h2>

      <div className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <InputField
            label="بارکد / کد کالا"
            name="Barcode"
            placeholder="بارکد یا کد کالا را وارد کنید"
            state={formState}
            setter={setFormStateWithCascade}
            required
            className="sm:flex-1"
          />
          <CustomButton
            variant="outline"
            className="w-full sm:w-auto sm:min-w-28"
            disabled={isChecking}
            onClick={() => {
              void handleCheckBarcode();
            }}
          >
            {isChecking ? "در حال بررسی..." : "بررسی"}
          </CustomButton>
        </div>

        {productName ? (
          <p className="text-sm text-muted">
            کالای انتخاب‌شده:{" "}
            <span className="font-medium text-foreground">{productName}</span>
          </p>
        ) : null}

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <DropDownField
            label="رنگ"
            name="ColorId"
            placeholder={
              isLoadingColors ? "در حال بارگذاری..." : "انتخاب رنگ"
            }
            options={colorOptions.map((color) => ({
              id: color.id,
              name: color.name,
            }))}
            state={formState}
            setter={setFormStateWithCascade}
            required
            disabled={
              colorOptions.length === 0 || isLoadingColors || isChecking
            }
            validationMessage="انتخاب رنگ الزامی است."
          />

          <DropDownField
            label="سایز"
            name="SizeUnitId"
            placeholder={
              colorId <= 0
                ? "ابتدا رنگ را انتخاب کنید"
                : sizeOptions.length === 0
                  ? "سایزی یافت نشد"
                  : "انتخاب سایز"
            }
            options={sizeOptions}
            state={formState}
            setter={setFormStateWithCascade}
            required
            disabled={colorId <= 0 || sizeOptions.length === 0 || isLoadingColors}
            validationMessage="انتخاب سایز الزامی است."
          />

          <DropDownField
            label="نام انبار"
            name="StockId"
            placeholder={
              colorId <= 0 || sizeUnitId < 0
                ? "ابتدا رنگ و سایز را انتخاب کنید"
                : isLoadingPositions
                  ? "در حال بارگذاری..."
                  : stockOptions.length === 0
                    ? "انباری یافت نشد"
                    : "انتخاب انبار"
            }
            options={stockOptions}
            state={formState}
            setter={setFormStateWithCascade}
            required
            disabled={!canSelectStock || isChecking}
            validationMessage="انتخاب انبار الزامی است."
          />

          <DropDownField
            label="موقعیت انبارش"
            name="StoragePositionId"
            placeholder={
              stockId <= 0
                ? "ابتدا انبار را انتخاب کنید"
                : isLoadingPositions
                  ? "در حال بارگذاری..."
                  : storageOptions.length === 0
                    ? "موقعیتی یافت نشد"
                    : "انتخاب موقعیت انبارش"
            }
            options={storageOptions}
            state={formState}
            setter={setFormStateWithCascade}
            required
            disabled={!canSelectPositions || isLoadingPositions}
            validationMessage="انتخاب موقعیت انبارش الزامی است."
          />
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <InputField
            label="تعداد"
            name="Count"
            placeholder="تعداد را وارد کنید"
            state={formState}
            setter={setFormStateWithCascade}
            required
            className="sm:max-w-xs"
            validationMessage="تعداد باید بیشتر از صفر باشد."
            validationFunction={(value) => {
              const parsed = Number(value);
              return Number.isFinite(parsed) && parsed > 0;
            }}
          />

          <CustomButton
            variant="primary"
            className="w-full sm:w-auto sm:min-w-28"
            disabled={isSubmitting}
            onClick={() => {
              void handleSubmit();
            }}
          >
            {isSubmitting ? "در حال ثبت..." : "ثبت"}
          </CustomButton>
        </div>

        {feedback ? (
          <p className="rounded-xl bg-brand-soft px-3 py-2 text-sm text-brand">
            {feedback}
          </p>
        ) : null}

        {error ? (
          <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </p>
        ) : null}
      </div>
    </div>
  );
};

export default BarcodeInputs;
