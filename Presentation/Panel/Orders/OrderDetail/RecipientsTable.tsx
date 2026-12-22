import type { GetOrderFullDetailRecipientServiceOutputDTO } from "@/Application/Orders/DTOs/Outputs/GetOrderFullDetailServiceOutputDTO";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import {
  displayOrderDetailDate,
  displayOrderDetailValue,
} from "./display";

type RecipientsTableProps = {
  recipients: GetOrderFullDetailRecipientServiceOutputDTO[];
};

const GRID_CLASS = "grid w-full grid-cols-10 items-center text-xs";

const RecipientsTable = ({ recipients }: RecipientsTableProps) => {
  return (
    <section className="rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5">
      <h2 className="mb-4 text-base font-bold text-foreground">
        لیست دریافت‌کنندگان
      </h2>
      <div className="overflow-x-auto rounded-xl border border-border">
        <div className="w-full min-w-[64rem]">
          <div
            className={`${GRID_CLASS} bg-[#f2f7f4] py-2 font-bold text-brand`}
          >
            <div className="px-2 text-center">ردیف</div>
            <div className="px-2 text-center">نام کالا</div>
            <div className="px-2 text-center">تاریخ تحویل</div>
            <div className="px-2 text-center">تعداد تحویل</div>
            <div className="px-2 text-center">سایز</div>
            <div className="px-2 text-center">رنگ</div>
            <div className="px-2 text-center">نام و نام خانوادگی</div>
            <div className="px-2 text-center">شماره تماس</div>
            <div className="px-2 text-center">استان</div>
            <div className="px-2 text-center">شهرستان</div>
          </div>
          {recipients.length > 0 ? (
            recipients.map((recipient, index) => (
              <div
                key={`${recipient.FullName}-${recipient.ProductName}-${index}`}
                className={`${GRID_CLASS} border-t border-border bg-white py-2 text-foreground`}
              >
                <div className="px-2 text-center">
                  {toPersianDigits(index + 1)}
                </div>
                <div className="min-w-0 break-words px-2 text-center">
                  {recipient.ProductName}
                </div>
                <div className="px-2 text-center">
                  {displayOrderDetailDate(recipient.DeliveryDate)}
                </div>
                <div className="px-2 text-center">
                  {displayOrderDetailValue(recipient.DeliveryCount)}
                </div>
                <div className="px-2 text-center">
                  {displayOrderDetailValue(recipient.SizeName)}
                </div>
                <div className="px-2 text-center">{recipient.ColorName}</div>
                <div className="min-w-0 break-words px-2 text-center">
                  {recipient.FullName}
                </div>
                <div className="px-2 text-center">
                  {displayOrderDetailValue(recipient.PhoneNumber)}
                </div>
                <div className="px-2 text-center">{recipient.ProvinceName}</div>
                <div className="px-2 text-center">{recipient.CityName}</div>
              </div>
            ))
          ) : (
            <p className="px-4 py-8 text-center text-sm text-muted">
              دریافت‌کننده‌ای برای این سفارش ثبت نشده است.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default RecipientsTable;
