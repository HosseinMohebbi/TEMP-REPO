export interface CreateOrderRequestItem {
  productId: number;
  count: number;
}

export interface CreateOrderRequest {
  totalCost: number;
  items: CreateOrderRequestItem[];
}