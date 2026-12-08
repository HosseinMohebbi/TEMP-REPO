import { toPersianDigits } from "@/Application/utils/toPersianDigits";

export type StoragePositionsTablePositionProps = {
  id: number;
  name: string;
  count: number;
};

export type StoragePositionsTableItemProps = {
  id: number;
  stockName: string;
  totalCount: number;
  positions: StoragePositionsTablePositionProps[];
  unit?: string;
};

type LeafRow = {
  position: StoragePositionsTablePositionProps | null;
  isFirstStockRow: boolean;
  stockRowSpan: number;
};

function buildLeafRows(
  positions: StoragePositionsTablePositionProps[],
): LeafRow[] {
  if (positions.length === 0) {
    return [
      {
        position: null,
        isFirstStockRow: true,
        stockRowSpan: 1,
      },
    ];
  }

  return positions.map((position, index) => ({
    position,
    isFirstStockRow: index === 0,
    stockRowSpan: positions.length,
  }));
}

const formatCount = (value: number) =>
  toPersianDigits(value.toLocaleString("en-US"));

const StoragePositionsTableItem = ({
  id,
  stockName,
  positions,
  unit = "عدد",
}: StoragePositionsTableItemProps) => {
  const leafRows = buildLeafRows(positions);
  const stockLabel = stockName.trim() || "—";
  const unitLabel = unit.trim() || "عدد";

  return (
    <>
      {leafRows.map((row, index) => (
        <tr
          key={`${id}-${row.position?.id ?? "empty"}-${index}`}
          className="border-b border-border align-middle last:border-b-0"
        >
          {row.isFirstStockRow ? (
            <td
              className="px-3 py-3 text-start font-medium text-foreground"
              rowSpan={row.stockRowSpan}
            >
              {toPersianDigits(stockLabel)}
            </td>
          ) : null}

          <td className="px-3 py-3 text-center text-foreground">
            {row.position
              ? toPersianDigits(row.position.name.trim() || "—")
              : "—"}
          </td>
          <td className="px-3 py-3 text-center font-semibold text-foreground">
            {row.position ? (
              <>
                {formatCount(row.position.count)}
                <span className="ms-1 text-xs font-normal text-muted">
                  {toPersianDigits(unitLabel)}
                </span>
              </>
            ) : (
              "—"
            )}
          </td>
        </tr>
      ))}
    </>
  );
};

export default StoragePositionsTableItem;
