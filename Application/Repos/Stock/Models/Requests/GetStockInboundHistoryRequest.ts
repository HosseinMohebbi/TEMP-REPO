/** Mirrors Beresan.API.Models.Stock.Request.GetStockInboundHistoryRequest */
export interface GetStockInboundHistoryRequest {
  stockId?: number | null;
  productId?: number | null;
  searchQuery?: string | null;
  page?: number;
  pageSize?: number;
}
