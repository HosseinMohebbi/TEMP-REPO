import Link from "next/link";
import { Package } from "lucide-react";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import ImageHandler from "@/Presentation/components/ImageHandler";

export type ListItemsPositionProps = {
  id: number;
  name: string;
  count: number;
};

export type ListItemsStockProps = {
  id: number;
  name: string;
  totalCount: number;
  positions: ListItemsPositionProps[];
};

export type ListItemsProps = {
  id: number;
  productName: string;
  productCode: string;
  pictureFileId: number | null;
  count: number;
  stocks: ListItemsStockProps[];
};

type LeafRow = {
  stock: ListItemsStockProps;
  position: ListItemsPositionProps | null;
  isFirstStockRow: boolean;
  stockRowSpan: number;
};

function buildLeafRows(stocks: ListItemsStockProps[]): LeafRow[] {
  const rows: LeafRow[] = [];

  for (const stock of stocks) {
    if (stock.positions.length === 0) {
      rows.push({
        stock,
        position: null,
        isFirstStockRow: true,
        stockRowSpan: 1,
      });
      continue;
    }

    stock.positions.forEach((position, index) => {
      rows.push({
        stock,
        position,
        isFirstStockRow: index === 0,
        stockRowSpan: stock.positions.length,
      });
    });
  }

  return rows;
}

const ListItems = ({
  id,
  productName,
  productCode,
  pictureFileId,
  count,
  stocks,
}: ListItemsProps) => {
  const leafRows = buildLeafRows(stocks);
  const productRowSpan = Math.max(leafRows.length, 1);

  if (leafRows.length === 0) {
    return (
      <tr className="border-b border-border align-middle">
        <td className="px-2 py-2 text-start">
          <div className="flex items-center gap-2.5">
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
            <span className="line-clamp-2 font-medium">
              {toPersianDigits(productName || "—")}
            </span>
          </div>
        </td>
        <td className="px-2 py-2 text-center">
          {toPersianDigits(productCode || "—")}
        </td>
        <td className="px-2 py-2 text-center">
          {toPersianDigits(count.toLocaleString("en-US"))}
        </td>
        <td className="px-2 py-2 text-start text-muted" colSpan={4}>
          انباری ثبت نشده است.
        </td>
        <td className="px-2 py-2 text-center">
          <Link
            href={`/panel/admin-stock/${id}`}
            className="inline-flex items-center justify-center rounded-lg border border-brand bg-white px-3 py-1.5 text-xs font-medium text-brand transition-colors hover:bg-brand-soft"
          >
            جزئیات
          </Link>
        </td>
      </tr>
    );
  }

  return (
    <>
      {leafRows.map((row, index) => {
        const isFirstProductRow = index === 0;

        return (
          <tr
            key={`${id}-${row.stock.id}-${row.position?.id ?? "empty"}-${index}`}
            className="border-b border-border align-middle"
          >
            {isFirstProductRow ? (
              <>
                <td className="px-2 py-2 text-start" rowSpan={productRowSpan}>
                  <div className="flex items-center gap-2.5">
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
                        <Package
                          className="size-4"
                          strokeWidth={1.8}
                          aria-hidden
                        />
                      </span>
                    )}
                    <span className="line-clamp-2 font-medium">
                      {toPersianDigits(productName || "—")}
                    </span>
                  </div>
                </td>
                <td
                  className="px-2 py-2 text-center"
                  rowSpan={productRowSpan}
                >
                  {toPersianDigits(productCode || "—")}
                </td>
                <td
                  className="px-2 py-2 text-center"
                  rowSpan={productRowSpan}
                >
                  {toPersianDigits(count.toLocaleString("en-US"))}
                </td>
              </>
            ) : null}

            {row.isFirstStockRow ? (
              <>
                <td
                  className="border-s border-border px-2 py-2 text-start font-medium"
                  rowSpan={row.stockRowSpan}
                >
                  {toPersianDigits(row.stock.name || "—")}
                </td>
                <td
                  className="px-2 py-2 text-center"
                  rowSpan={row.stockRowSpan}
                >
                  {toPersianDigits(
                    row.stock.totalCount.toLocaleString("en-US"),
                  )}
                </td>
              </>
            ) : null}

            <td className="border-s border-border px-2 py-2 text-start">
              {row.position
                ? toPersianDigits(row.position.name || "—")
                : "—"}
            </td>
            <td className="px-2 py-2 text-center">
              {row.position
                ? toPersianDigits(row.position.count.toLocaleString("en-US"))
                : "—"}
            </td>

            {isFirstProductRow ? (
              <td className="px-2 py-2 text-center" rowSpan={productRowSpan}>
                <Link
                  href={`/panel/admin-stock/${id}`}
                  className="inline-flex items-center justify-center rounded-lg border border-brand bg-white px-3 py-1.5 text-xs font-medium text-brand transition-colors hover:bg-brand-soft"
                >
                  جزئیات
                </Link>
              </td>
            ) : null}
          </tr>
        );
      })}
    </>
  );
};

export default ListItems;
