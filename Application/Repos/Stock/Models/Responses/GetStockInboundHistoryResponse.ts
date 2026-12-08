/** Mirrors Beresan.API.Models.Stock.Response.GetStockInboundHistoryResponse */
export interface GetStockInboundHistoryReceiptItem {
  id: number;
  providerName: string;
  receiptCreatedAt: string;
  /** Backend property name is RceiptCode */
  rceiptCode: string;
  count: number;
  productSizeUnit: string;
  productSizes: string;
  productColor: string;
}

export interface GetStockInboundHistoryResponse {
  items: GetStockInboundHistoryReceiptItem[];
  page: number;
  pageSize: number;
  pageCount: number;
  totalCount: number;
}
