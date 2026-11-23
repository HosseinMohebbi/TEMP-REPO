export interface GetOrderOutboundItemsResponseOutboundItem {
  id: number;
  productId: number;
  name: string;
  productCode: string | null;
  provider: string;
  storagePosition: string;
  stock: string;
  count: number;
}

export interface GetOrderOutboundItemsResponse {
  stockOutboundId: number | null;
  items: GetOrderOutboundItemsResponseOutboundItem[];
}
