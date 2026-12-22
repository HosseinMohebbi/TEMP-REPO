import { OrderStatus } from "@/Application/Domain/Enums/OrderStatus";

const ORDER_STATUS_NAMES = new Set(
  Object.keys(OrderStatus).filter((key) => Number.isNaN(Number(key))),
);

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  [OrderStatus.CART]: "سبد خرید",
  [OrderStatus.NEEDPAYMENT]: "نیاز به پرداخت",
  [OrderStatus.PAID]: "در انتظار انباردار",
  [OrderStatus.PENDING]: "در انتظار مدیر انبار",
  [OrderStatus.APPROVED]: "آماده ارسال",
  [OrderStatus.SENT]: "ارسال شده",
  [OrderStatus.REJECTED]: "رد شده",
  [OrderStatus.CANCELLED]: "لغو شده",
};

export const ORDER_STATUS_FILTER_OPTIONS: {
  value: OrderStatus;
  label: string;
}[] = [
  { value: OrderStatus.NEEDPAYMENT, label: ORDER_STATUS_LABELS[OrderStatus.NEEDPAYMENT] },
  { value: OrderStatus.PAID, label: ORDER_STATUS_LABELS[OrderStatus.PAID] },
  { value: OrderStatus.PENDING, label: ORDER_STATUS_LABELS[OrderStatus.PENDING] },
  { value: OrderStatus.APPROVED, label: ORDER_STATUS_LABELS[OrderStatus.APPROVED] },
  { value: OrderStatus.SENT, label: ORDER_STATUS_LABELS[OrderStatus.SENT] },
  { value: OrderStatus.REJECTED, label: ORDER_STATUS_LABELS[OrderStatus.REJECTED] },
  { value: OrderStatus.CANCELLED, label: ORDER_STATUS_LABELS[OrderStatus.CANCELLED] },
  { value: OrderStatus.CART, label: ORDER_STATUS_LABELS[OrderStatus.CART] },
];

export function getOrderStatusLabel(status: OrderStatus | number): string {
  return ORDER_STATUS_LABELS[status as OrderStatus] ?? String(status);
}

export function parseOrderStatus(
  value: string | number | undefined | null,
): OrderStatus | "" {
  if (value == null || value === "") {
    return "";
  }

  if (typeof value === "number") {
    return Number.isFinite(value) && value in OrderStatus
      ? (value as OrderStatus)
      : "";
  }

  const trimmed = value.trim();
  if (!trimmed) {
    return "";
  }

  const asNumber = Number(trimmed);
  if (Number.isFinite(asNumber) && asNumber in OrderStatus) {
    return asNumber as OrderStatus;
  }

  const upper = trimmed.toUpperCase();
  if (ORDER_STATUS_NAMES.has(upper)) {
    return OrderStatus[upper as keyof typeof OrderStatus] as OrderStatus;
  }

  return "";
}

export function orderStatusToQueryValue(status: OrderStatus): string {
  return OrderStatus[status] ?? String(status);
}
