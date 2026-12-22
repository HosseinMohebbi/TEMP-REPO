import type { GetOrderFullDetailItemServiceOutputDTO } from "@/Application/Orders/DTOs/Outputs/GetOrderFullDetailServiceOutputDTO";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { displayOrderDetailValue } from "./display";

type ItemsTableProps = {
  items: GetOrderFullDetailItemServiceOutputDTO[];
};

const GRID_CLASS =
  "grid w-full grid-cols-7 items-center text-xs";

const ItemsTable = ({ items }: ItemsTableProps) => {
  return (
    <section className="rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5">
      <h2 className="mb-4 text-base font-bold text-foreground">اقلام سفارش</h2>
      <div className="overflow-x-auto rounded-xl border border-border">
        <div className="w-full min-w-[48rem]">
          <div
            className={`${GRID_CLASS} bg-[#f2f7f4] py-2 font-bold text-brand`}
          >
            <div className="px-2 text-center">ردیف</div>
            <div className="px-2 text-center">نام کالا</div>
            <div className="px-2 text-center">تأمین‌کننده</div>
            <div className="px-2 text-center">تعداد</div>
            <div className="px-2 text-center">واحد</div>
            <div className="px-2 text-center">رنگ</div>
            <div className="px-2 text-center">سایز</div>
          </div>
          {items.length > 0 ? (
            items.map((item, index) => (
              <div
                key={`${item.ProductName}-${item.ProviderName}-${index}`}
                className={`${GRID_CLASS} border-t border-border bg-white py-2 text-foreground`}
              >
                <div className="px-2 text-center">
                  {toPersianDigits(index + 1)}
                </div>
                <div className="min-w-0 break-words px-2 text-center">
                  {item.ProductName}
                </div>
                <div className="min-w-0 break-words px-2 text-center">
                  {item.ProviderName}
                </div>
                <div className="px-2 text-center">
                  {displayOrderDetailValue(item.Count)}
                </div>
                <div className="px-2 text-center">{item.UnitName}</div>
                <div className="px-2 text-center">{item.ColorName}</div>
                <div className="px-2 text-center">
                  {displayOrderDetailValue(item.SizeName)}
                </div>
              </div>
            ))
          ) : (
            <p className="px-4 py-8 text-center text-sm text-muted">
              قلمی برای این سفارش یافت نشد.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default ItemsTable;
