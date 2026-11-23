/** Mirrors Beresan.API.Models.Order.Request.CreateOrderRequest */
export interface CreateOrderRequestItem {
  productId: number;
  providerId: number;
  count: number;
}

export interface CreateOrderRequest {
  peopleGroupId: number;
  items: CreateOrderRequestItem[];
}
