export interface GetStockInboundHistoryReceiptItemDTO {
  Id: number;
  ProviderName: string;
  ReceiptCreatedAt: string;
  ReceiptCode: string;
  Count: number;
  ProductSizeUnit: string;
  ProductSizes: string;
  ProductColor: string;
}

export interface GetStockInboundHistoryServiceOutputDTO {
  Items: GetStockInboundHistoryReceiptItemDTO[];
  Page: number;
  PageSize: number;
  PageCount: number;
  TotalCount: number;
}
