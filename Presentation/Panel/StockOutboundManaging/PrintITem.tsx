import { toPersianDigits } from "@/Application/utils/toPersianDigits";

const PRINT_TABLE_ROW =
  "print-table-row grid w-full items-stretch border-b border-border";

const PRINT_TABLE_CELL =
  "border-e border-border px-1 py-2 text-center text-[10px] leading-snug text-foreground sm:px-1.5 sm:text-xs print:px-0.5 print:py-1 print:text-[8px] print:leading-tight";

const PRINT_TABLE_CELL_LAST = `${PRINT_TABLE_CELL} border-e-0`;

export type PrintITemProps = {
  rowIndex: number;
  productName: string;
  productImageUrl?: string;
  productImageAlt?: string;
  productCode: string;
  brand: string;
  model: string;
  requestCount: number;
  unit: string;
  colorName: string;
  sizeName: string;
  technicalDetails: string;
  warehouseName: string;
  storagePosition: string;
};

const displayValue = (value: string) => {
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : "—";
};

const PrintITem = ({
  rowIndex,
  productName,
  productImageUrl,
  productImageAlt = "تصویر کالای ثبت‌ شده",
  productCode,
  brand,
  model,
  requestCount,
  unit,
  colorName,
  sizeName,
  technicalDetails,
  warehouseName,
  storagePosition,
}: PrintITemProps) => {
  return (
    <div className={`${PRINT_TABLE_ROW} bg-white`}>
      <div
        className={`${PRINT_TABLE_CELL} flex items-center justify-center font-medium`}
      >
        {toPersianDigits(rowIndex)}
      </div>

      <div
        className={`${PRINT_TABLE_CELL} flex items-center gap-1.5 px-1.5 text-start print:gap-1`}
      >
        {productImageUrl ? (
          <div className="flex w-12 shrink-0 flex-col items-center gap-0.5 print:w-10">
            <div className="flex size-10 items-center justify-center overflow-hidden rounded-md border border-border bg-surface print:size-9 print:rounded-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={productImageUrl}
                alt={productImageAlt}
                className="size-full object-cover print:object-contain"
              />
            </div>
            <span className="text-[8px] leading-tight text-muted print:hidden">
              تصویر کالای ثبت‌ شده
            </span>
          </div>
        ) : null}

        <span className="min-w-0 flex-1 break-words font-bold text-brand">
          {displayValue(productName)}
        </span>
      </div>

      <div className={`${PRINT_TABLE_CELL} flex items-center justify-center break-all`}>
        {displayValue(productCode)}
      </div>
      <div className={`${PRINT_TABLE_CELL} flex items-center justify-center break-words`}>
        {displayValue(brand)}
      </div>
      <div className={`${PRINT_TABLE_CELL} flex items-center justify-center break-words`}>
        {displayValue(model)}
      </div>
      <div className={`${PRINT_TABLE_CELL} flex items-center justify-center`}>
        {toPersianDigits(requestCount)}
      </div>
      <div className={`${PRINT_TABLE_CELL} flex items-center justify-center`}>
        {displayValue(unit)}
      </div>
      <div className={`${PRINT_TABLE_CELL} flex items-center justify-center break-all`}>
        {displayValue(colorName)}
      </div>
      <div className={`${PRINT_TABLE_CELL} flex items-center justify-center break-words`}>
        {displayValue(sizeName)}
      </div>
      <div className={`${PRINT_TABLE_CELL} flex items-center justify-center break-words`}>
        {displayValue(technicalDetails)}
      </div>
      <div className={`${PRINT_TABLE_CELL} flex items-center justify-center break-words`}>
        {displayValue(warehouseName)}
      </div>
      <div
        className={`${PRINT_TABLE_CELL_LAST} flex items-center justify-center break-all`}
      >
        {displayValue(storagePosition)}
      </div>
    </div>
  );
};

export default PrintITem;
