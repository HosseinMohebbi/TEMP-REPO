export interface GetStockInboundHistoryServiceInputDTO {
  StockId?: number | null;
  SearchQuery?: string | null;
  Page?: number;
  PageSize?: number;
}
