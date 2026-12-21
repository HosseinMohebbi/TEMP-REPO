import Link from "next/link";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { GRID_CLASS } from "@/Presentation/Panel/ShipmentApi/ListHeader";

export type ListItemsProps = {
  orderId: number;
  requesterName: string;
  receiverPhoneNumber: string;
  provinceName: string;
  cityName: string;
  address: string;
};

const ListItems = ({
  orderId,
  requesterName,
  receiverPhoneNumber,
  provinceName,
  cityName,
  address,
}: ListItemsProps) => {
  return (
    <div
      className={`${GRID_CLASS} border-b border-border bg-white py-2 text-xs text-foreground`}
    >
      <div className="min-w-0 break-words px-2 text-center font-bold">
        {toPersianDigits(orderId)}
      </div>
      <div className="min-w-0 break-words px-2 text-center">{requesterName}</div>
      <div className="min-w-0 break-words px-2 text-center">
        {toPersianDigits(receiverPhoneNumber || "—")}
      </div>
      <div className="min-w-0 break-words px-2 text-center">
        {provinceName || "—"}
      </div>
      <div className="min-w-0 break-words px-2 text-center">
        {cityName || "—"}
      </div>
      <div className="min-w-0 break-words px-2 text-center">
        {address || "—"}
      </div>
      <div className="min-w-0 px-2 text-center">
        <Link
          href={`/panel/shipment-api/${orderId}`}
          className="inline-flex items-center justify-center rounded-lg bg-brand px-2.5 py-1.5 text-center text-[11px] font-bold leading-5 text-white transition-colors hover:bg-brand-dark"
        >
          ثبت کد رهگیری مرسوله
        </Link>
      </div>
      <div className="min-w-0 px-2 text-center">
        <Link
          href={`/panel/stockoutboundmanaging/order/${orderId}`}
          className="inline-flex items-center justify-center rounded-lg border border-border bg-white px-2.5 py-1.5 text-center text-[11px] font-bold leading-5 text-brand transition-colors hover:bg-surface"
        >
          مشاهده حواله خروج از انبار
        </Link>
      </div>
    </div>
  );
};

export default ListItems;
