import {
  PRINT_TABLE_CELL,
  PRINT_TABLE_CELL_LAST,
  PRINT_TABLE_ROW,
} from "@/presentation/Panel/StockOutbound/printTableStyles";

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
        زیرگروه
      </div>
      <div className={`${PRINT_TABLE_CELL} flex items-center justify-center font-bold`}>
        برند
      </div>
      <div className={`${PRINT_TABLE_CELL} flex items-center justify-center font-bold`}>
        مدل
      </div>
      <div className={`${PRINT_TABLE_CELL} flex items-center justify-center font-bold`}>
        رده هزینه خدمات
      </div>
      <div className={`${PRINT_TABLE_CELL} flex items-center justify-center font-bold`}>
        تعداد درخواست
      </div>
      <div className={`${PRINT_TABLE_CELL} flex items-center justify-center font-bold`}>
        واحد
      </div>
      <div className={`${PRINT_TABLE_CELL} flex items-center justify-center font-bold`}>
        تعداد قلم درخواستی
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
