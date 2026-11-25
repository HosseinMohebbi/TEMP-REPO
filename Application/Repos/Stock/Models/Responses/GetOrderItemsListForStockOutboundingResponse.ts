export interface GetOrderItemsListForStockOutboundingResponseOrderItem {
  id: number;
  productId: number;
  name: string;
  productCode: string | null;
  provider: string;
  colorId: number;
  colorName: string;
  sizeUnitId: number;
  sizeName: string;
  count: number;
  stockOutboundCount: number;
  remainingCount: number;
  status: boolean;
}

export interface GetOrderItemsListForStockOutboundingResponse {
  stockOutboundId: number | null;
  items: GetOrderItemsListForStockOutboundingResponseOrderItem[];
}
