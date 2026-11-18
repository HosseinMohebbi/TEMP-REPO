import { OrderStatus } from "@/Application/Domain/Enums/OrderStatus";

const ORDER_STATUS_NAMES = new Set(
  Object.keys(OrderStatus).filter((key) => Number.isNaN(Number(key))),
);

export function parseOrderStatus(
  value: string | number | undefined | null,
): OrderStatus | "" {
  if (value == null || value === "") {
    return "";
  }

  if (typeof value === "number") {
    return Number.isFinite(value) ? (value as OrderStatus) : "";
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
