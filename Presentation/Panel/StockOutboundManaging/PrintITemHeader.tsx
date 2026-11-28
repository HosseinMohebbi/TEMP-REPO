const PRINT_TABLE_ROW =
  "print-table-row grid w-full items-stretch border-b border-border";

const PRINT_TABLE_CELL =
  "border-e border-border px-1 py-2 text-center text-[10px] leading-snug text-foreground sm:px-1.5 sm:text-xs print:px-0.5 print:py-1 print:text-[8px] print:leading-tight";

const PRINT_TABLE_CELL_LAST = `${PRINT_TABLE_CELL} border-e-0`;

const PrintITemHeader = () => {
  return (
    <div className={`${PRINT_TABLE_ROW} bg-[#f2f7f4] text-brand`}>
      <div className={`${PRINT_TABLE_CELL} flex items-center justify-center font-bold`}>
        ردیف
      </div>
      <div className={`${PRINT_TABLE_CELL} flex items-center justify-center font-bold`}>
        نام کالا / تصویر
      </div>
      <div className={`${PRINT_TABLE_CELL} flex items-center justify-center font-bold`}>
        کد کالا
      </div>
      <div className={`${PRINT_TABLE_CELL} flex items-center justify-center font-bold`}>
        برند
      </div>
      <div className={`${PRINT_TABLE_CELL} flex items-center justify-center font-bold`}>
        مدل
      </div>
      <div className={`${PRINT_TABLE_CELL} flex items-center justify-center font-bold`}>
        تعداد درخواست
      </div>
      <div className={`${PRINT_TABLE_CELL} flex items-center justify-center font-bold`}>
        واحد
      </div>
      <div className={`${PRINT_TABLE_CELL} flex items-center justify-center font-bold`}>
        رنگ
      </div>
      <div className={`${PRINT_TABLE_CELL} flex items-center justify-center font-bold`}>
        سایز
      </div>
      <div className={`${PRINT_TABLE_CELL} flex items-center justify-center font-bold`}>
        مشخصات فنی
      </div>
      <div className={`${PRINT_TABLE_CELL} flex items-center justify-center font-bold`}>
        نام انبار
      </div>
      <div
        className={`${PRINT_TABLE_CELL_LAST} flex items-center justify-center font-bold`}
      >
        موقعیت انبارش
      </div>
    </div>
  );
};

export default PrintITemHeader;
