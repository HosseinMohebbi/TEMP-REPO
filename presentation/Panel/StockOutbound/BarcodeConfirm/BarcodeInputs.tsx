"use client";

import { useState, type Dispatch, type SetStateAction } from "react";
import { useRouter } from "next/navigation";
import type { CreateProductFormData } from "@/Application/Product/DTOs/Input/CreateProductServiceInputDTO";
import { GetProductStockStoragePositionsListService } from "@/Application/Products/Services/GetProductStockStoragePositionsListService";
import { GetProductStocksListService } from "@/Application/Products/Services/GetProductStocksListService";
import { AddProductToOutboundService } from "@/Application/Stocks/Services/AddProductToOutboundService";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import CustomButton from "@/presentation/Panel/StockOutbound/CustomButton";
import { DropDownField, InputField } from "@/presentation/Panel/ui";

type BarcodeInputsProps = {
  orderId: number;
  peopleGroupId?: number;
};

type StockOption = {
  id: number;
  name: string;
};

type StoragePositionOption = {
  id: number;
  name: string;
};

const INITIAL_FORM: CreateProductFormData = {
  Barcode: "",
  StockId: "",
  StoragePositionId: "",
  Count: "",
};

const BarcodeInputs = ({ orderId, peopleGroupId }: BarcodeInputsProps) => {
  const router = useRouter();
  const [formState, setFormState] =
    useState<CreateProductFormData>(INITIAL_FORM);
  const [productId, setProductId] = useState<number | null>(null);
  const [productName, setProductName] = useState("");
  const [stockOptions, setStockOptions] = useState<StockOption[]>([]);
  const [storageOptions, setStorageOptions] = useState<StoragePositionOption[]>(
    [],
  );
  const [isChecking, setIsChecking] = useState(false);
  const [isLoadingPositions, setIsLoadingPositions] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const stockIdValue = formState.StockId;
  const stockId =
    typeof stockIdValue === "number" && Number.isFinite(stockIdValue)
      ? stockIdValue
      : 0;
  const canSelectPositions = productId != null && stockId > 0;

  const loadStoragePositions = async (
    nextProductId: number,
    nextStockId: number,
  ) => {
    setIsLoadingPositions(true);
    setStorageOptions([]);
    setError(null);

    try {
      const result = await new GetProductStockStoragePositionsListService(
        new HttpClient(),
      ).GetByProductAndStock({
        ProductId: nextProductId,
        StockId: nextStockId,
      });

      setStorageOptions(
        result.StoragePositions.map((item) => ({
          id: item.StoragePositionId,
          name: `${item.StoragePositionName} (${toPersianDigits(item.Count)})`,
        })),
      );
    } catch (loadError) {
      setStorageOptions([]);
      setError(
        loadError instanceof Error
          ? loadError.message
          : "دریافت موقعیت‌های انبار ناموفق بود.",
      );
    } finally {
      setIsLoadingPositions(false);
    }
  };

  const setFormStateWithCascade: Dispatch<
    SetStateAction<CreateProductFormData>
  > = (updater) => {
    let changedStockId: number | null = null;

    setFormState((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater;

      if (prev.StockId === next.StockId) {
        return next;
      }

      const nextStockId =
        typeof next.StockId === "number" && Number.isFinite(next.StockId)
          ? next.StockId
          : 0;
      changedStockId = nextStockId;

      return {
        ...next,
        StoragePositionId: "",
      };
    });

    if (changedStockId == null) {
      return;
    }

    if (productId != null && changedStockId > 0) {
      void loadStoragePositions(productId, changedStockId);
      return;
    }

    setStorageOptions([]);
  };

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
    setStorageOptions([]);
    setFormState((prev) => ({
      ...prev,
      StockId: "",
      StoragePositionId: "",
    }));

    try {
      const result = await new GetProductStocksListService(
        new HttpClient(),
      ).GetByBarcode({
        ProductBarcode: barcode,
      });

      setProductId(result.ProductId);
      setProductName(result.ProductName);
      setStockOptions(
        result.Stocks.map((item) => ({
          id: item.StockId,
          name: `${item.StockName} — موجودی ${toPersianDigits(item.Count)}`,
        })),
      );
      setFeedback(
        result.Stocks.length > 0
          ? `کالا «${result.ProductName}» پیدا شد.`
          : `کالا «${result.ProductName}» پیدا شد؛ انباری برای آن ثبت نشده است.`,
      );
    } catch (checkError) {
      setProductId(null);
      setProductName("");
      setStockOptions([]);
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

    if (
      peopleGroupId == null ||
      !Number.isFinite(peopleGroupId) ||
      peopleGroupId <= 0
    ) {
      setError("شناسه گروه مردم برای ثبت خروج انبار الزامی است.");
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
        PeopleGroupId: peopleGroupId,
        ProductId: productId,
        Count: count,
        StockId: stockId,
        StoragePositionId: storagePositionId,
      });

      setFeedback(result.Message);
      setFormState(INITIAL_FORM);
      setProductId(null);
      setProductName("");
      setStockOptions([]);
      setStorageOptions([]);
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

        <div className="grid gap-3 md:grid-cols-2">
          <DropDownField
            label="نام انبار"
            name="StockId"
            placeholder="انتخاب انبار"
            options={stockOptions}
            state={formState}
            setter={setFormStateWithCascade}
            required
            disabled={stockOptions.length === 0 || isChecking}
            validationMessage="انتخاب انبار الزامی است."
          />

          <DropDownField
            label="موقعیت انبارش"
            name="StoragePositionId"
            placeholder={
              isLoadingPositions ? "در حال بارگذاری..." : "انتخاب موقعیت انبارش"
            }
            options={storageOptions}
            state={formState}
            setter={setFormStateWithCascade}
            required
            disabled={
              !canSelectPositions ||
              storageOptions.length === 0 ||
              isLoadingPositions
            }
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
