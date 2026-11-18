export interface AddProductToStockOutboundRequest {
  orderId: number;
  peopleGroupId: number;
  productId: number;
  count: number;
  stockId: number;
  storagePositionId: number;
}
