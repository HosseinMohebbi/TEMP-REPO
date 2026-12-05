import {
  PRINT_TABLE_CELL,
  PRINT_TABLE_CELL_LAST,
  PRINT_TABLE_ROW,
} from "@/Presentation/Panel/StockOutbound/printTableStyles";

const PrintITemHeader = () => {
  return (
    <div className={`${PRINT_TABLE_ROW} bg-[#f2f7f4] text-brand`}>
      <div
        className={`${PRINT_TABLE_CELL} flex items-center justify-center font-bold`}
      >
        ردیف
      </div>
      <div
        className={`${PRINT_TABLE_CELL} flex items-center justify-center font-bold`}
      >
        نام کالا / تصویر
      </div>
      <div
        className={`${PRINT_TABLE_CELL} flex items-center justify-center font-bold`}
      >
        کد کالا
      </div>
      <div
        className={`${PRINT_TABLE_CELL} flex items-center justify-center font-bold`}
      >
        برند
      </div>
      <div
        className={`${PRINT_TABLE_CELL} flex items-center justify-center font-bold`}
      >
        مدل
      </div>
      <div
        className={`${PRINT_TABLE_CELL} flex items-center justify-center font-bold`}
      >
        تعداد درخواست
      </div>
      <div
        className={`${PRINT_TABLE_CELL} flex items-center justify-center font-bold`}
      >
        واحد
      </div>
      <div
        className={`${PRINT_TABLE_CELL} flex items-center justify-center font-bold`}
      >
        رنگ
      </div>
      <div
        className={`${PRINT_TABLE_CELL} flex items-center justify-center font-bold`}
      >
        سایز
      </div>
      <div
        className={`${PRINT_TABLE_CELL} flex items-center justify-center font-bold`}
      >
        مشخصات فنی
      </div>
      <div
        className={`${PRINT_TABLE_CELL} flex items-center justify-center font-bold`}
      >
        نام انبار
      </div>
      <div
        className={`${PRINT_TABLE_CELL} flex items-center justify-center font-bold`}
      >
        موقعیت انبارش
      </div>
      <div
        className={`${PRINT_TABLE_CELL_LAST} flex items-center justify-center font-bold`}
      >
        موجودی موقعیت
      </div>
    </div>
  );
};

export default PrintITemHeader;
