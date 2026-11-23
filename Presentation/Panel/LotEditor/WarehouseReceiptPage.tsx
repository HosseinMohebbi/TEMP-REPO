"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type SetStateAction,
} from "react";
import { Check } from "lucide-react";
import type { CreateProductFormData } from "@/Application/Product/DTOs/Input/CreateProductServiceInputDTO";
import { CreateStockReceiptService } from "@/Application/Stocks/Services/CreateStockReceiptService";
import { GetStockStoragePositionsService } from "@/Application/Stocks/Services/GetStockStoragePositionsService";
import { dateInputToIso } from "@/Application/utils/date";
import { getProductUnitLabel } from "@/Domain/Contents/ProductContent";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import { WarehouseReceiptInfoSection } from "./WarehouseReceiptInfoSection";
import { WarehouseReceiptItemForm } from "./WarehouseReceiptItemForm";
import { WarehouseReceiptItemsTable } from "./WarehouseReceiptItemsTable";
import {
  computeReceivedItemCount,
  type WarehouseReceiptColorOption,
  type WarehouseReceiptItem,
  type WarehouseReceiptProductOption,
  type WarehouseReceiptSizeUnitOption,
  type WarehouseReceiptStockOption,
  type WarehouseReceiptStoragePositionOption,
} from "./warehouseReceiptTypes";

const INITIAL_RECEIPT_STATE: CreateProductFormData = {
  ReceiptDate: "",
  SupplierId: "",
  DelivererName: "",
  DeliveryMinutesNumber: "",
  Description: "",
};

const INITIAL_ITEM_STATE: CreateProductFormData = {
  ProductId: "",
  ProductCode: "",
  StockId: "",
  StoragePositionId: "",
  Quantity: "",
  ColorId: "",
  SizeUnitId: "",
  ReceivedItemCount: "",
  MaxPerOrder: "",
  ItemDescription: "",
};

function getScalar(value: CreateProductFormData[string] | undefined): string {
  if (value == null || typeof value === "object") {
    return "";
  }

  return String(value);
}

function createItemId() {
  return `item-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function withDerivedItemFields(
  next: CreateProductFormData,
  products: WarehouseReceiptProductOption[],
): CreateProductFormData {
  const productId = getScalar(next.ProductId);
  const selectedProduct = products.find(
    (product) => String(product.id) === productId,
  );
  const quantity = getScalar(next.Quantity);

  return {
    ...next,
    ProductCode: selectedProduct?.code ?? getScalar(next.ProductCode),
    ReceivedItemCount: computeReceivedItemCount(
      quantity,
      selectedProduct?.productUnitCount ?? 0,
    ),
  };
}

export function WarehouseReceiptPage() {
  const [receiptState, setReceiptState] =
    useState<CreateProductFormData>(INITIAL_RECEIPT_STATE);
  const [itemState, setItemState] =
    useState<CreateProductFormData>(INITIAL_ITEM_STATE);
  const [products, setProducts] = useState<WarehouseReceiptProductOption[]>([]);
  const [stocks, setStocks] = useState<WarehouseReceiptStockOption[]>([]);
  const [storagePositions, setStoragePositions] = useState<
    WarehouseReceiptStoragePositionOption[]
  >([]);
  const [colors, setColors] = useState<WarehouseReceiptColorOption[]>([]);
  const [sizeUnits, setSizeUnits] = useState<WarehouseReceiptSizeUnitOption[]>(
    [],
  );
  const [isLoadingStoragePositions, setIsLoadingStoragePositions] =
    useState(false);
  const [items, setItems] = useState<WarehouseReceiptItem[]>([]);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [feedbackTone, setFeedbackTone] = useState<"error" | "success">(
    "error",
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [itemFormKey, setItemFormKey] = useState(0);
  const feedbackRef = useRef<HTMLParagraphElement>(null);

  const handleProductsChange = useCallback(
    (nextProducts: WarehouseReceiptProductOption[]) => {
      setProducts(nextProducts);
    },
    [],
  );

  const handleStocksChange = useCallback(
    (nextStocks: WarehouseReceiptStockOption[]) => {
      setStocks(nextStocks);
    },
    [],
  );

  const handleColorsChange = useCallback(
    (nextColors: WarehouseReceiptColorOption[]) => {
      setColors(nextColors);
    },
    [],
  );

  const handleSizeUnitsChange = useCallback(
    (nextSizeUnits: WarehouseReceiptSizeUnitOption[]) => {
      setSizeUnits(nextSizeUnits);
    },
    [],
  );

  const setItemStateWithCascade = (
    action: SetStateAction<CreateProductFormData>,
  ) => {
    setItemState((previous) => {
      const next = typeof action === "function" ? action(previous) : action;
      const previousStockId = getScalar(previous.StockId);
      const nextStockId = getScalar(next.StockId);

      const withClearedStorage =
        previousStockId !== nextStockId
          ? {
              ...next,
              StoragePositionId: "",
            }
          : next;

      return withDerivedItemFields(withClearedStorage, products);
    });
  };

  useEffect(() => {
    const stockId = Number(getScalar(itemState.StockId));

    if (!Number.isFinite(stockId) || stockId <= 0) {
      setStoragePositions([]);
      setIsLoadingStoragePositions(false);
      return;
    }

    let cancelled = false;

    const loadPositions = async () => {
      setIsLoadingStoragePositions(true);

      try {
        const result = await new GetStockStoragePositionsService(
          new HttpClient(),
        ).GetByStockId(stockId);

        if (cancelled) {
          return;
        }

        setStoragePositions(
          result.Items.map((item) => ({
            id: item.Id,
            name: item.Name,
          })),
        );
      } catch {
        if (cancelled) {
          return;
        }

        setStoragePositions([]);
      } finally {
        if (!cancelled) {
          setIsLoadingStoragePositions(false);
        }
      }
    };

    void loadPositions();

    return () => {
      cancelled = true;
    };
  }, [itemState.StockId]);

  useEffect(() => {
    setItemState((previous) => withDerivedItemFields(previous, products));
  }, [products]);

  useEffect(() => {
    if (!feedback) {
      return;
    }

    feedbackRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    });

    if (feedbackTone === "error") {
      return;
    }

    const timer = window.setTimeout(() => {
      setFeedback(null);
    }, 4000);

    return () => window.clearTimeout(timer);
  }, [feedback, feedbackTone]);

  const resetItemForm = () => {
    setItemState(INITIAL_ITEM_STATE);
    setStoragePositions([]);
    setItemFormKey((current) => current + 1);
  };

  const handleAddToTable = () => {
    const productId = Number(getScalar(itemState.ProductId));
    const product = products.find((entry) => entry.id === productId);
    const stockId = Number(getScalar(itemState.StockId));
    const stock = stocks.find((entry) => entry.id === stockId);
    const storagePositionId = Number(getScalar(itemState.StoragePositionId));
    const storagePosition = storagePositions.find(
      (entry) => entry.id === storagePositionId,
    );
    const colorId = Number(getScalar(itemState.ColorId));
    const color = colors.find((entry) => entry.id === colorId);
    const sizeUnitId = Number(getScalar(itemState.SizeUnitId));
    const sizeUnit = sizeUnits.find((entry) => entry.id === sizeUnitId);
    const quantity = getScalar(itemState.Quantity).trim();
    const receivedItemCount = computeReceivedItemCount(
      quantity,
      product?.productUnitCount ?? 0,
    );

    if (
      !product ||
      !stock ||
      !storagePosition ||
      !color ||
      !sizeUnit ||
      !quantity ||
      Number(quantity) <= 0 ||
      !receivedItemCount
    ) {
      setFeedbackTone("error");
      setFeedback("لطفاً فیلدهای الزامی قلم کالا را تکمیل کنید.");
      return;
    }

    setItems((current) => [
      ...current,
      {
        Id: createItemId(),
        ProductId: product.id,
        ProductName: product.name,
        ProductCode: getScalar(itemState.ProductCode) || product.code,
        StockId: stock.id,
        StockName: stock.name,
        StoragePositionId: storagePosition.id,
        StoragePosition: storagePosition.name,
        Quantity: quantity,
        UnitId: product.productUnit,
        UnitName: getProductUnitLabel(product.productUnit),
        UnitCount: product.productUnitCount,
        ColorId: color.id,
        ColorName: color.name,
        SizeUnitId: sizeUnit.id,
        SizeUnitName: sizeUnit.name,
        ReceivedItemCount: receivedItemCount,
        MaxPerOrder: getScalar(itemState.MaxPerOrder).trim(),
        Description: getScalar(itemState.ItemDescription).trim(),
      },
    ]);

    setFeedbackTone("success");
    setFeedback("کالا به جدول رسید اضافه شد.");
    resetItemForm();
  };

  const handleFinalSubmit = async () => {
    const receiptDate = getScalar(receiptState.ReceiptDate).trim();
    const supplierId = Number(getScalar(receiptState.SupplierId));
    const delivererName = getScalar(receiptState.DelivererName).trim();
    const sessionNumber = getScalar(receiptState.DeliveryMinutesNumber).trim();
    const description = getScalar(receiptState.Description).trim();

    if (
      !receiptDate ||
      !Number.isFinite(supplierId) ||
      supplierId <= 0 ||
      !delivererName ||
      !sessionNumber ||
      !description
    ) {
      setFeedbackTone("error");
      setFeedback("لطفاً اطلاعات الزامی رسید را تکمیل کنید.");
      return;
    }

    if (items.length === 0) {
      setFeedbackTone("error");
      setFeedback("حداقل یک کالا باید به جدول اضافه شود.");
      return;
    }

    setIsSubmitting(true);
    setFeedback(null);

    try {
      const result = await new CreateStockReceiptService(
        new HttpClient(),
      ).Create({
        EntryDate: dateInputToIso(receiptDate),
        ProviderId: supplierId,
        DelivererName: delivererName,
        SessionNumber: sessionNumber,
        Description: description,
        Items: items.map((item) => ({
          ProductId: item.ProductId,
          StockId: item.StockId,
          StoragePositionId: item.StoragePositionId,
          Count: Number(item.Quantity),
          ProductUnit: item.UnitId,
          ColorId: item.ColorId,
          SizeUnitId: item.SizeUnitId,
          Description: item.Description || undefined,
        })),
      });

      setFeedbackTone(result.Success ? "success" : "error");
      setFeedback(result.Message);

      if (result.Success) {
        setReceiptState(INITIAL_RECEIPT_STATE);
        setItems([]);
        resetItemForm();
      }
    } catch (submitError) {
      setFeedbackTone("error");
      setFeedback(
        submitError instanceof Error
          ? submitError.message
          : "ثبت رسید انبار ناموفق بود.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-4">
      {feedback ? (
        <p
          ref={feedbackRef}
          className={`rounded-xl px-3 py-2 text-sm ${
            feedbackTone === "success"
              ? "bg-brand-soft text-brand"
              : "bg-red-50 text-red-700"
          }`}
        >
          {feedback}
        </p>
      ) : null}

      <WarehouseReceiptInfoSection
        state={receiptState}
        setter={setReceiptState}
      />

      <WarehouseReceiptItemForm
        state={itemState}
        setter={setItemStateWithCascade}
        products={products}
        stocks={stocks}
        storagePositions={storagePositions}
        colors={colors}
        sizeUnits={sizeUnits}
        isLoadingStoragePositions={isLoadingStoragePositions}
        formResetKey={itemFormKey}
        onProductsChange={handleProductsChange}
        onStocksChange={handleStocksChange}
        onColorsChange={handleColorsChange}
        onSizeUnitsChange={handleSizeUnitsChange}
        onAddToTable={handleAddToTable}
        onStartNewItem={resetItemForm}
      />

      <WarehouseReceiptItemsTable
        items={items}
        onRemove={(id) => {
          setItems((current) => current.filter((item) => item.Id !== id));
        }}
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {feedback && feedbackTone === "error" ? (
          <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700 sm:max-w-xl">
            {feedback}
          </p>
        ) : (
          <span className="hidden sm:block" />
        )}
        <button
          type="button"
          disabled={isSubmitting}
          onClick={() => {
            void handleFinalSubmit();
          }}
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
        >
          <Check className="size-4" aria-hidden strokeWidth={2.2} />
          {isSubmitting ? "در حال ثبت..." : "ثبت نهایی و ایجاد رسید"}
        </button>
      </div>
    </div>
  );
}
