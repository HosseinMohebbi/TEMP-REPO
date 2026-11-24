"use client";

import { useCallback, useEffect, useState, type SetStateAction } from "react";
import { Check } from "lucide-react";
import type { CreateProductFormData } from "@/Application/Product/DTOs/Input/CreateProductServiceInputDTO";
import { WarehouseReceiptInfoSection } from "./WarehouseReceiptInfoSection";
import { WarehouseReceiptItemForm } from "./WarehouseReceiptItemForm";
import { WarehouseReceiptItemsTable } from "./WarehouseReceiptItemsTable";
import {
  UNIT_OPTIONS,
  type WarehouseReceiptItem,
  type WarehouseReceiptProductOption,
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
  StockName: "انبار مرکزی",
  StoragePosition: "",
  Quantity: "",
  UnitId: 1,
  ReceivedItemCount: "",
  ReceivedItemCountSecondary: "",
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

export function WarehouseReceiptPage() {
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

  const handleProductsChange = useCallback(
    (nextProducts: WarehouseReceiptProductOption[]) => {
      setProducts(nextProducts);
    },
    [],
  );

  const setItemStateWithCascade = (
    action: SetStateAction<CreateProductFormData>,
  ) => {
    setItemState((previous) => {
      const next = typeof action === "function" ? action(previous) : action;

      const previousProductId = getScalar(previous.ProductId);
      const nextProductId = getScalar(next.ProductId);

      if (previousProductId === nextProductId) {
        return next;
      }

      const selectedProduct = products.find(
        (product) => String(product.id) === nextProductId,
      );

      return {
        ...next,
        ProductCode: selectedProduct?.code ?? "",
      };
    });
  };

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
  };

  const handleAddToTable = () => {
    const productId = Number(getScalar(itemState.ProductId));
    const product = products.find((entry) => entry.id === productId);
    const unitId = Number(getScalar(itemState.UnitId));
    const unit = UNIT_OPTIONS.find((entry) => entry.id === unitId);
    const quantity = getScalar(itemState.Quantity).trim();
    const stockName = getScalar(itemState.StockName).trim();
    const storagePosition = getScalar(itemState.StoragePosition).trim();
    const receivedItemCount = getScalar(itemState.ReceivedItemCount).trim();
    const receivedItemCountSecondary = getScalar(
      itemState.ReceivedItemCountSecondary,
    ).trim();

    if (
      !product ||
      !unit ||
      !stockName ||
      !storagePosition ||
      !quantity ||
      Number(quantity) <= 0 ||
      !receivedItemCount ||
      !receivedItemCountSecondary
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
        StockName: stockName,
        StoragePosition: storagePosition,
        Quantity: quantity,
        UnitId: unit.id,
        UnitName: unit.name,
        ReceivedItemCount: receivedItemCount,
        ReceivedItemCountSecondary: receivedItemCountSecondary,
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
        onProductsChange={handleProductsChange}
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
