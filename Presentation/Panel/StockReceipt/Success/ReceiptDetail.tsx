import { toPersianDigits } from "@/Application/utils/toPersianDigits";

export type ReceiptDetailProps = {
  receivedDate: string;
  providerName: string;
  delivererName: string;
  applicantUserName: string;
  productTypeCount: number;
  productsCount: number;
  destinationStockName: string;
  sessionNumber: string;
  description: string;
};

const displayValue = (value: string | number) => {
  const text = String(value ?? "").trim();
  return text.length > 0 ? text : "—";
};

const FieldRow = ({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) => (
  <div className="flex items-start justify-between gap-4">
    <span className="shrink-0 text-sm text-muted">{label}</span>
    <span className="min-w-0 text-left text-sm font-bold text-foreground break-words">
      {displayValue(value)}
    </span>
  </div>
);

const ReceiptDetail = ({
  receivedDate,
  providerName,
  delivererName,
  applicantUserName,
  productTypeCount,
  productsCount,
  destinationStockName,
  sessionNumber,
  description,
}: ReceiptDetailProps) => {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 border-y border-border py-4 sm:grid-cols-3 sm:gap-0">
        <div className="flex flex-col gap-3 sm:border-e sm:border-border sm:px-5">
          <FieldRow
            label="تاریخ دریافت"
            value={toPersianDigits(receivedDate)}
          />
          <FieldRow label="تأمین‌کننده" value={providerName} />
          <FieldRow label="نام تحویل‌دهنده" value={delivererName} />
        </div>

        <div className="flex flex-col gap-3 sm:border-e sm:border-border sm:px-5">
          <FieldRow label="نام ثبت‌کننده" value={applicantUserName} />
          <FieldRow
            label="تعداد اقلام دریافتی"
            value={`${toPersianDigits(productTypeCount)} کالا`}
          />
          <FieldRow
            label="مجموع اقلام دریافتی"
            value={`${toPersianDigits(productsCount)} قلم`}
          />
        </div>

        <div className="flex flex-col gap-3 sm:px-5">
          <FieldRow label="انبار مقصد" value={destinationStockName} />
          <FieldRow
            label="شماره صورتجلسه تحویل"
            value={toPersianDigits(sessionNumber)}
          />
        </div>
      </div>

      <div className="rounded-xl bg-[#f2f7f4] px-4 py-3 text-sm text-foreground">
        <span className="text-muted">توضیحات رسید: </span>
        <span className="font-medium">{displayValue(description)}</span>
      </div>
    </div>
  );
};

export default ReceiptDetail;
