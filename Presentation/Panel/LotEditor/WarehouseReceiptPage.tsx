"use client";

import { useCallback, useEffect, useState, type SetStateAction } from "react";
import { useRouter } from "next/navigation";
import { Check } from "lucide-react";
import type { CreateProductFormData } from "@/Application/Product/DTOs/Input/CreateProductServiceInputDTO";
import { CreateStockReceiptService } from "@/Application/Stocks/Services/CreateStockReceiptService";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";
import { WarehouseReceiptInfoSection } from "./WarehouseReceiptInfoSection";
import { WarehouseReceiptItemForm } from "./WarehouseReceiptItemForm";
import { WarehouseReceiptItemsTable } from "./WarehouseReceiptItemsTable";
import type { ProductUnit } from "@/Application/Domain/Enums/ProductUnit";
import type {
  WarehouseReceiptItem,
  WarehouseReceiptProductOption,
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
  SizeUnitId: "",
  SizeUnitName: "",
  ProductUnit: "",
  ProductUnitName: "",
  ColorId: "",
  ColorName: "",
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

function isSameReceiptItem(
  item: WarehouseReceiptItem,
  nextItem: Omit<WarehouseReceiptItem, "Id" | "Quantity">,
): boolean {
  return (
    item.ProductId === nextItem.ProductId &&
    item.ProductCode === nextItem.ProductCode &&
    item.StockId === nextItem.StockId &&
    item.StoragePositionId === nextItem.StoragePositionId &&
    item.ProductUnit === nextItem.ProductUnit &&
    item.SizeUnitId === nextItem.SizeUnitId &&
    item.ColorId === nextItem.ColorId &&
    item.MaxPerOrder === nextItem.MaxPerOrder &&
    item.Description === nextItem.Description
  );
}

export function WarehouseReceiptPage() {
  const router = useRouter();
  const [receiptState, setReceiptState] = useState<CreateProductFormData>(
    INITIAL_RECEIPT_STATE,
  );
  const [itemState, setItemState] =
    useState<CreateProductFormData>(INITIAL_ITEM_STATE);
  const [products, setProducts] = useState<WarehouseReceiptProductOption[]>([]);
  const [items, setItems] = useState<WarehouseReceiptItem[]>([]);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [feedbackTone, setFeedbackTone] = useState<"error" | "success">(
    "error",
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showItemErrors, setShowItemErrors] = useState(false);
  const [itemFieldsResetKey, setItemFieldsResetKey] = useState(0);

  const handleProductsChange = useCallback(
    (nextProducts: WarehouseReceiptProductOption[]) => {
      setProducts(nextProducts);
    },
    [],
  );

  const setItemStateWithCascade = useCallback(
    (action: SetStateAction<CreateProductFormData>) => {
      setItemState((previous) => {
        const next = typeof action === "function" ? action(previous) : action;

        const previousProductId = getScalar(previous.ProductId);
        const nextProductId = getScalar(next.ProductId);
        const previousStockId = getScalar(previous.StockId);
        const nextStockId = getScalar(next.StockId);

        let result = next;

        if (previousProductId !== nextProductId) {
          const selectedProduct = products.find(
            (product) => String(product.id) === nextProductId,
          );

          result = {
            ...result,
            ProductCode: selectedProduct?.code ?? "",
            ProductUnit: "",
            ProductUnitName: "",
          };
        }

        if (previousStockId !== nextStockId) {
          result = {
            ...result,
            StoragePositionId: "",
            StoragePosition: "",
          };
        }

        return result;
      });
    },
    [products],
  );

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
    setShowItemErrors(false);
    setItemFieldsResetKey((current) => current + 1);
  };

  const handleAddToTable = () => {
    const productId = Number(getScalar(itemState.ProductId));
    const product = products.find((entry) => entry.id === productId);
    const stockId = Number(getScalar(itemState.StockId));
    const storagePositionId = Number(getScalar(itemState.StoragePositionId));
    const colorId = Number(getScalar(itemState.ColorId));
    const sizeUnitId = Number(getScalar(itemState.SizeUnitId));
    const productUnit = Number(getScalar(itemState.ProductUnit)) as ProductUnit;
    const quantity = getScalar(itemState.Quantity).trim();

    if (
      !product ||
      !Number.isFinite(stockId) ||
      stockId <= 0 ||
      !Number.isFinite(storagePositionId) ||
      storagePositionId <= 0 ||
      !Number.isFinite(colorId) ||
      colorId <= 0 ||
      !Number.isFinite(sizeUnitId) ||
      sizeUnitId <= 0 ||
      !Number.isFinite(productUnit) ||
      productUnit <= 0 ||
      !quantity ||
      Number(quantity) <= 0
    ) {
      setShowItemErrors(true);
      setFeedbackTone("error");
      setFeedback("لطفاً فیلدهای الزامی قلم کالا را تکمیل کنید.");
      return;
    }

    const stockName = getScalar(itemState.StockName).trim();
    const storagePosition = getScalar(itemState.StoragePosition).trim();
    const colorName = getScalar(itemState.ColorName).trim();
    const sizeUnitName = getScalar(itemState.SizeUnitName).trim();
    const productUnitName = getScalar(itemState.ProductUnitName).trim();

    if (
      !stockName ||
      !storagePosition ||
      !colorName ||
      !sizeUnitName ||
      !productUnitName
    ) {
      setShowItemErrors(true);
      setFeedbackTone("error");
      setFeedback("لطفاً فیلدهای الزامی قلم کالا را تکمیل کنید.");
      return;
    }

    const nextItem = {
      ProductId: product.id,
      ProductName: product.name,
      ProductCode: getScalar(itemState.ProductCode) || product.code,
      StockId: stockId,
      StockName: stockName,
      StoragePositionId: storagePositionId,
      StoragePosition: storagePosition,
      ProductUnit: productUnit,
      ProductUnitName: productUnitName,
      SizeUnitId: sizeUnitId,
      SizeUnitName: sizeUnitName,
      ColorId: colorId,
      ColorName: colorName,
      MaxPerOrder: getScalar(itemState.MaxPerOrder).trim(),
      Description: getScalar(itemState.ItemDescription).trim(),
    };

    const existingItem = items.find((item) => isSameReceiptItem(item, nextItem));

    setItems((current) => {
      const existingIndex = current.findIndex((item) =>
        isSameReceiptItem(item, nextItem),
      );

      if (existingIndex < 0) {
        return [
          ...current,
          {
            Id: createItemId(),
            ...nextItem,
            Quantity: quantity,
          },
        ];
      }

      return current.map((item, index) => {
        if (index !== existingIndex) {
          return item;
        }

        const currentQuantity = Number(item.Quantity);
        const addedQuantity = Number(quantity);
        const nextQuantity =
          (Number.isFinite(currentQuantity) ? currentQuantity : 0) +
          (Number.isFinite(addedQuantity) ? addedQuantity : 0);

        return {
          ...item,
          Quantity: String(nextQuantity),
        };
      });
    });

    setFeedbackTone("success");
    setFeedback(
      existingItem
        ? "تعداد کالای مشابه در جدول به‌روزرسانی شد."
        : "کالا به جدول رسید اضافه شد.",
    );
    resetItemForm();
  };

  const handleFinalSubmit = async () => {
    const receiptDate = getScalar(receiptState.ReceiptDate).trim();
    const supplierId = Number(getScalar(receiptState.SupplierId).trim());

    if (!receiptDate || !Number.isFinite(supplierId) || supplierId <= 0) {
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
        EntryDate: receiptDate,
        ProviderId: supplierId,
        DelivererName: getScalar(receiptState.DelivererName).trim(),
        SessionNumber: getScalar(receiptState.DeliveryMinutesNumber).trim(),
        Description: getScalar(receiptState.Description).trim() || undefined,
        Items: items.map((item) => ({
          ProductId: item.ProductId,
          StockId: item.StockId,
          StoragePositionId: item.StoragePositionId,
          Count: Number(item.Quantity),
          ProductUnit: item.ProductUnit,
          ColorId: item.ColorId,
          SizeUnitId: item.SizeUnitId,
          Description: item.Description || undefined,
        })),
      });

      if (!result.Success || result.ReceiptId == null || result.ReceiptId <= 0) {
        setFeedbackTone("error");
        setFeedback(result.Message || "ثبت رسید انبار ناموفق بود.");
        return;
      }

      router.push(`/panel/lot-editor/receipt/${result.ReceiptId}`);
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
        onProductsChange={handleProductsChange}
        onAddToTable={handleAddToTable}
        onStartNewItem={resetItemForm}
        showError={showItemErrors}
        fieldsResetKey={itemFieldsResetKey}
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
          disabled={isSubmitting}
          onClick={() => {
            void handleFinalSubmit();
          }}
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          <Check className="size-4" aria-hidden strokeWidth={2.2} />
          {isSubmitting ? "در حال ثبت..." : "ثبت نهایی و ایجاد رسید"}
        </button>
      </div>
    </div>
  );
}
