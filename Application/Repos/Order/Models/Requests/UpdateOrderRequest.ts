export interface UpdateOrderRequestItem {
  productId: number;
  count: number;
}

export interface UpdateOrderRequest {
  items: UpdateOrderRequestItem[];
}