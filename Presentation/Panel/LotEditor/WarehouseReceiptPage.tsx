"use client";

import {
  useCallback,
  useEffect,
  useState,
  type SetStateAction,
} from "react";
import { Check } from "lucide-react";
import type { CreateProductFormData } from "@/Application/Product/DTOs/Input/CreateProductServiceInputDTO";
import { GetStockStoragePositionsService } from "@/Application/Stocks/Services/GetStockStoragePositionsService";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import { WarehouseReceiptInfoSection } from "./WarehouseReceiptInfoSection";
import { WarehouseReceiptItemForm } from "./WarehouseReceiptItemForm";
import { WarehouseReceiptItemsTable } from "./WarehouseReceiptItemsTable";
import {
  computeReceivedItemCount,
  type WarehouseReceiptItem,
  type WarehouseReceiptProductOption,
  type WarehouseReceiptStockOption,
  type WarehouseReceiptStoragePositionOption,
  type WarehouseReceiptUnitOption,
} from "./warehouseReceiptTypes";

const INITIAL_RECEIPT_STATE: CreateProductFormData = {
  ReceiptDate: "",
  ReceiptNumber: "",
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
  UnitId: "",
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
  units: WarehouseReceiptUnitOption[],
): CreateProductFormData {
  const productId = getScalar(next.ProductId);
  const selectedProduct = products.find(
    (product) => String(product.id) === productId,
  );
  const unitId = Number(getScalar(next.UnitId));
  const selectedUnit = units.find((unit) => unit.id === unitId);
  const quantity = getScalar(next.Quantity);

  return {
    ...next,
    ProductCode: selectedProduct?.code ?? getScalar(next.ProductCode),
    ReceivedItemCount: computeReceivedItemCount(
      quantity,
      selectedUnit?.count ?? 0,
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
  const [units, setUnits] = useState<WarehouseReceiptUnitOption[]>([]);
  const [storagePositions, setStoragePositions] = useState<
    WarehouseReceiptStoragePositionOption[]
  >([]);
  const [isLoadingStoragePositions, setIsLoadingStoragePositions] =
    useState(false);
  const [items, setItems] = useState<WarehouseReceiptItem[]>([]);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [feedbackTone, setFeedbackTone] = useState<"error" | "success">(
    "error",
  );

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

  const handleUnitsChange = useCallback(
    (nextUnits: WarehouseReceiptUnitOption[]) => {
      setUnits(nextUnits);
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

      return withDerivedItemFields(withClearedStorage, products, units);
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
    setItemState((previous) =>
      withDerivedItemFields(previous, products, units),
    );
  }, [products, units]);

  useEffect(() => {
    if (!feedback) {
      return;
    }

    const timer = window.setTimeout(() => {
      setFeedback(null);
    }, 4000);

    return () => window.clearTimeout(timer);
  }, [feedback]);

  const resetItemForm = () => {
    setItemState(INITIAL_ITEM_STATE);
    setStoragePositions([]);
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
    const unitId = Number(getScalar(itemState.UnitId));
    const unit = units.find((entry) => entry.id === unitId);
    const quantity = getScalar(itemState.Quantity).trim();
    const receivedItemCount = computeReceivedItemCount(
      quantity,
      unit?.count ?? 0,
    );

    if (
      !product ||
      !stock ||
      !storagePosition ||
      !unit ||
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
        UnitId: unit.id,
        UnitName: unit.name,
        UnitCount: unit.count,
        ReceivedItemCount: receivedItemCount,
        MaxPerOrder: getScalar(itemState.MaxPerOrder).trim(),
        Description: getScalar(itemState.ItemDescription).trim(),
      },
    ]);

    setFeedbackTone("success");
    setFeedback("کالا به جدول رسید اضافه شد.");
    resetItemForm();
  };

  const handleFinalSubmit = () => {
    const receiptDate = getScalar(receiptState.ReceiptDate).trim();
    const receiptNumber = getScalar(receiptState.ReceiptNumber).trim();
    const supplierId = getScalar(receiptState.SupplierId).trim();

    if (!receiptDate || !receiptNumber || !supplierId) {
      setFeedbackTone("error");
      setFeedback("لطفاً اطلاعات الزامی رسید را تکمیل کنید.");
      return;
    }

    if (items.length === 0) {
      setFeedbackTone("error");
      setFeedback("حداقل یک کالا باید به جدول اضافه شود.");
      return;
    }

    setFeedbackTone("success");
    setFeedback(
      "فرم آماده است؛ اتصال به API ثبت رسید در مرحله بعد انجام می‌شود.",
    );
  };

  return (
    <div className="space-y-4">
      {feedback ? (
        <p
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
        units={units}
        storagePositions={storagePositions}
        isLoadingStoragePositions={isLoadingStoragePositions}
        onProductsChange={handleProductsChange}
        onStocksChange={handleStocksChange}
        onUnitsChange={handleUnitsChange}
        onAddToTable={handleAddToTable}
        onStartNewItem={resetItemForm}
      />

      <WarehouseReceiptItemsTable
        items={items}
        onRemove={(id) => {
          setItems((current) => current.filter((item) => item.Id !== id));
        }}
      />

      <div className="flex justify-start">
        <button
          type="button"
          onClick={handleFinalSubmit}
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-brand-dark sm:w-auto"
        >
          <Check className="size-4" aria-hidden strokeWidth={2.2} />
          ثبت نهایی و ایجاد رسید
        </button>
      </div>
    </div>
  );
}
