export interface GetOrderOutboundItemsResponseOutboundItem {
  id: number;
  productId: number;
  name: string;
  productCode: string | null;
  provider: string;
  storagePosition: string;
  stock: string;
  colorId: number;
  colorName: string;
  sizeUnitId: number;
  sizeName: string;
  count: number;
}

export interface GetOrderOutboundItemsResponse {
  stockOutboundId: number | null;
  items: GetOrderOutboundItemsResponseOutboundItem[];
}
