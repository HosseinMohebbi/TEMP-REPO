/** Mirrors Beresan.API.Models.Order.Request.ValidateOrderRequest */
export interface ValidateOrderRequestItem {
  productId: number;
  providerId: number;
  count: number;
  colorId: number;
  sizeUnitId: number;
  needyPersonIds: number[];
}

export interface ValidateOrderRequest {
  items: ValidateOrderRequestItem[];
}
