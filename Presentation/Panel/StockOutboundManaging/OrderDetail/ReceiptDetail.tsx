import { toPersianDigits } from "@/Application/utils/toPersianDigits";

export type ReceiptDetailProps = {
  createdDate: string;
  orderId: string | number;
  ordererUserName: string;
  approverUserName: string;
  productCount: number;
  stockOutboundId: string | number;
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
  createdDate,
  orderId,
  ordererUserName,
  approverUserName,
  productCount,
  stockOutboundId,
}: ReceiptDetailProps) => {
  return (
    <div className="grid gap-4 border-y border-border py-4 sm:grid-cols-3 sm:gap-0">
      <div className="flex flex-col gap-3 sm:border-e sm:border-border sm:px-5">
        <FieldRow label="تاریخ صدور" value={toPersianDigits(createdDate)} />
        <FieldRow label="شماره سفارش" value={orderId} />
      </div>

      <div className="flex flex-col gap-3 sm:border-e sm:border-border sm:px-5">
        <FieldRow label="درخواست‌کننده" value={ordererUserName} />
        <FieldRow label="نام تأییدکننده" value={approverUserName} />
      </div>

      <div className="flex flex-col gap-3 sm:px-5">
        <FieldRow
          label="تعداد کالاهای حواله"
          value={`${toPersianDigits(productCount)} کالا`}
        />
        <FieldRow
          label="شماره حواله"
          value={toPersianDigits(stockOutboundId)}
        />
      </div>
    </div>
  );
};

export default ReceiptDetail;
