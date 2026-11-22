import { OrderStatus } from "@/Application/Domain/Enums/OrderStatus";
import { orderStatusToQueryValue } from "@/Application/Orders/orderStatus";

const fieldClassName =
  "mt-1.5 w-full rounded-xl border border-border bg-white px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-brand";

const STATUS_OPTIONS: { value: OrderStatus; label: string }[] = [
  { value: OrderStatus.NEEDPAYMENT, label: "نیاز به پرداخت" },
  { value: OrderStatus.PENDING, label: "در انتظار" },
  { value: OrderStatus.PAID, label: "پرداخت‌شده" },
  { value: OrderStatus.APPROVED, label: "تأیید شده" },
  { value: OrderStatus.SENT, label: "در حال توزیع" },
  { value: OrderStatus.REJECTED, label: "رد شده" },
  { value: OrderStatus.CANCELLED, label: "لغو شده" },
];

type TopBarProps = {
  orderNumber?: string;
  status?: OrderStatus | "";
  pageCount?: number;
};

const TopBar = ({
  orderNumber = "",
  status = "",
  pageCount = 10,
}: TopBarProps) => {
  const statusValue = status === "" ? "" : orderStatusToQueryValue(status);

  return (
    <form
      method="get"
      key={`${orderNumber}-${statusValue}-${pageCount}`}
      className="grid gap-4 sm:grid-cols-[1fr_1fr_auto]"
    >
      <input type="hidden" name="page" value="1" />
      <input type="hidden" name="pageCount" value={String(pageCount)} />

      <label className="block text-sm font-medium text-foreground">
        شماره سفارش
        <input
          type="text"
          name="orderNumber"
          defaultValue={orderNumber}
          placeholder="جستجوی شماره سفارش"
          className={fieldClassName}
        />
      </label>

      <label className="block text-sm font-medium text-foreground">
        وضعیت
        <select
          name="status"
          defaultValue={statusValue}
          className={`${fieldClassName} appearance-none bg-[length:1rem] bg-[left_0.85rem_center] bg-no-repeat pe-3.5 ps-10`}
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%236b7280' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
          }}
        >
          <option value="">همه</option>
          {STATUS_OPTIONS.map((option) => (
            <option
              key={option.value}
              value={orderStatusToQueryValue(option.value)}
            >
              {option.label}
            </option>
          ))}
        </select>
      </label>

      <div className="flex items-end">
        <button
          type="submit"
          className="inline-flex h-[42px] w-full items-center justify-center rounded-xl bg-brand px-4 text-sm font-bold text-white transition-colors hover:bg-brand-dark sm:w-auto"
        >
          اعمال فیلتر
        </button>
      </div>
    </form>
  );
};

export default TopBar;
