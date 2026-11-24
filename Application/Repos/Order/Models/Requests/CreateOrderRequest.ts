/** Mirrors Beresan.API.Models.Order.Request.CreateOrderRequest */
export interface CreateOrderRequestItem {
  productId: number;
  providerId: number;
  count: number;
  colorId: number;
  sizeUnitId: number;
}

export interface CreateOrderRequest {
  items: CreateOrderRequestItem[];
}
