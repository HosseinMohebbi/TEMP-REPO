export interface GetOrderItemsListForStockOutboundingResponseOrderItem {
  id: number;
  productId: number;
  name: string;
  provider: string;
  count: number;
  stockOutboundCount: number;
  remainingCount: number;
  status: boolean;
}

export interface GetOrderItemsListForStockOutboundingResponse {
  stockOutboundId: number | null;
  items: GetOrderItemsListForStockOutboundingResponseOrderItem[];
}
