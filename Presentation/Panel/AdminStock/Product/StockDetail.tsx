import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { GetProductInventoryService } from "@/Application/Products/Services/GetProductInventoryService";
import { HttpServer } from "@/Infrastructure/Services/HttpServer";
import InventoryTable from "@/Presentation/Panel/AdminStock/Product/InventoryTable";
import type { InventoryTableItemProps } from "@/Presentation/Panel/AdminStock/Product/InventoryTableItem";

type Props = {
  productId: number;
};

const formatCount = (value: number) =>
  toPersianDigits(value.toLocaleString("en-US"));

const StockDetail = async ({ productId }: Props) => {
  let errorMessage: string | null = null;
  let unit = "عدد";
  let totalCount = 0;
  let items: InventoryTableItemProps[] = [];

  try {
    const inventory = await new GetProductInventoryService(
      new HttpServer(),
    ).GetInventory({ ProductId: productId });

    unit = inventory.ProductSizeUnit.trim() || "عدد";
    totalCount = inventory.Count;
    items = inventory.Variants.filter(
      (variant) => Number.isFinite(variant.Quantity) && variant.Quantity > 0,
    )
      .map((variant) => ({
        id: variant.Id,
        colorName: variant.ColorName,
        sizeName: variant.SizeName,
        quantity: variant.Quantity,
      }))
      .sort((a, b) => {
        const colorCompare = a.colorName.localeCompare(b.colorName, "fa");
        if (colorCompare !== 0) {
          return colorCompare;
        }
        return a.sizeName.localeCompare(b.sizeName, "fa");
      });
  } catch (error) {
    errorMessage =
      error instanceof Error
        ? error.message
        : "دریافت خلاصه موجودی کالا ناموفق بود.";
  }

  if (errorMessage) {
    return (
      <section className="overflow-hidden rounded-3xl border border-border bg-white p-4 shadow-sm sm:p-5">
        <h2 className="mb-4 text-base font-bold text-foreground">
          خلاصه موجودی کالا
        </h2>
        <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {errorMessage}
        </p>
      </section>
    );
  }

  return (
    <section className="overflow-hidden rounded-3xl border border-border bg-white p-4 shadow-sm sm:p-5">
      <h2 className="mb-4 text-base font-bold text-foreground">
        خلاصه موجودی کالا
      </h2>

      <div className="rounded-2xl border border-border px-4 py-6 text-center">
        <p className="text-sm text-muted">تعداد کل موجودی</p>
        <p className="mt-2 text-4xl font-bold tracking-tight text-brand sm:text-5xl">
          {formatCount(totalCount)}
        </p>
        <p className="mt-2 text-sm text-muted">{toPersianDigits(unit)}</p>
      </div>

      <div className="mt-4 space-y-2">
        <p className="text-sm font-medium text-muted">موجودی بر اساس رنگ و سایز</p>
        <InventoryTable
          items={items}
          emptyMessage={
            totalCount > 0
              ? "تفکیک رنگ و سایز از API برنگشته است."
              : "موجودی تفکیکی برای این کالا ثبت نشده است."
          }
        />
      </div>
    </section>
  );
};

export default StockDetail;
