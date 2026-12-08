export interface GetStockInboundHistoryServiceInputDTO {
  StockId?: number | null;
  ProductId?: number | null;
  SearchQuery?: string | null;
  Page?: number;
  PageSize?: number;
}
