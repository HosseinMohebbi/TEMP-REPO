export const OrderScanStatus = {
  NotScanned: false,
  Scanned: true,
} as const;

export type OrderScanStatus = boolean;

export const OrderScanStatusLabels = {
  false: "اسکن نشده",
  true: "اسکن شده",
} as const;

export function getOrderScanStatusLabel(status: boolean): string {
  return status
    ? OrderScanStatusLabels.true
    : OrderScanStatusLabels.false;
}
