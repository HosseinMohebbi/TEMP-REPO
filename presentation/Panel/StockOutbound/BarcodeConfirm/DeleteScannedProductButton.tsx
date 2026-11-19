"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { DeleteStockOutboundItemService } from "@/Application/Stocks/Services/DeleteStockOutboundItemService";
import { HttpClient } from "@/Infrastructure/Services/HttpClient";

type DeleteScannedProductButtonProps = {
  stockOutboundItemId: number;
};

const DeleteScannedProductButton = ({
  stockOutboundItemId,
}: DeleteScannedProductButtonProps) => {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDelete = async () => {
    setIsDeleting(true);
    setError(null);

    try {
      await new DeleteStockOutboundItemService(new HttpClient()).Delete({
        StockOutboundItemId: stockOutboundItemId,
      });
      router.refresh();
    } catch (deleteError) {
      setError(
        deleteError instanceof Error
          ? deleteError.message
          : "حذف آیتم خروج انبار ناموفق بود.",
      );
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="flex flex-col items-center gap-1">
      <button
        type="button"
        disabled={isDeleting}
        onClick={() => {
          void handleDelete();
        }}
        className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700 transition-colors hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60"
        aria-label="حذف"
      >
        <Trash2 className="size-3.5" aria-hidden strokeWidth={1.8} />
        {isDeleting ? "..." : "حذف"}
      </button>
      {error ? <span className="text-[10px] text-red-600">{error}</span> : null}
    </div>
  );
};

export default DeleteScannedProductButton;
