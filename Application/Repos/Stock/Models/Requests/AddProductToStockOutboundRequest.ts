export interface AddProductToStockOutboundRequest {
  orderId: number;
  productId: number;
  count: number;
  stockId: number;
  storagePositionId: number;
}
