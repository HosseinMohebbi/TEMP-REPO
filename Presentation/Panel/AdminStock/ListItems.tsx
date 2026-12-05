import Link from "next/link";
import { Package } from "lucide-react";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import ImageHandler from "@/Presentation/components/ImageHandler";

export type ListItemsProps = {
  id: number;
  productId: number;
  productName: string;
  productCode: string;
  pictureFileId: number | null;
  stockName: string;
  currentCount: number;
  orderableCount: number;
  unitName: string;
  storagePositions: { id: number; name: string }[];
};

const ListItems = ({
  productId,
  productName,
  productCode,
  pictureFileId,
  stockName,
  currentCount,
  orderableCount,
  unitName,
  storagePositions,
}: ListItemsProps) => {
  return (
    <div className="panel-table-row w-full">
      <div className="panel-table-col-flex-sm min-w-52 !text-start">
        <div className="flex w-full items-center justify-start gap-2.5">
          {pictureFileId ? (
            <ImageHandler
              fileId={pictureFileId}
              alt={productName}
              width={40}
              height={40}
              className="size-10 shrink-0 rounded-lg object-cover"
            />
          ) : (
            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-surface text-muted">
              <Package className="size-4" strokeWidth={1.8} aria-hidden />
            </span>
          )}
          <span className="min-w-0 flex-1 line-clamp-2 text-start font-medium">
            {toPersianDigits(productName || "—")}
          </span>
        </div>
      </div>
      <div className="panel-table-col w-28">
        {toPersianDigits(productCode || "—")}
      </div>
      <div className="panel-table-col-flex-sm min-w-36">
        {toPersianDigits(stockName || "—")}
      </div>
      <div className="panel-table-col w-32">
        {toPersianDigits(currentCount.toLocaleString("en-US"))} {unitName}
      </div>
      <div className="panel-table-col w-36">
        {toPersianDigits(orderableCount.toLocaleString("en-US"))}
      </div>
      <div className="panel-table-col-flex-sm min-w-44">
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {storagePositions.length > 0 ? (
            storagePositions.map((position) => (
              <span
                key={position.id}
                className="inline-flex items-center rounded-md border border-border bg-surface px-2 py-0.5 text-xs font-medium text-foreground"
              >
                {toPersianDigits(position.name)}
              </span>
            ))
          ) : (
            <span className="text-muted">—</span>
          )}
        </div>
      </div>
      <div className="panel-table-col w-28">
        <Link
          href={`/panel/products/${productId}`}
          className="inline-flex items-center justify-center rounded-lg border border-brand bg-white px-3 py-1.5 text-xs font-medium text-brand transition-colors hover:bg-brand-soft"
        >
          جزئیات
        </Link>
      </div>
    </div>
  );
};

export default ListItems;
