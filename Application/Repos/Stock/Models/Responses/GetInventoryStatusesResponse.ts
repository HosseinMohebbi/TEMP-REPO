/** Mirrors Beresan.API.Models.Stock.Response.GetInventoryStatusesResponse */
export interface GetInventoryStatusesResponse {
  totalReceiptCount: number;
  totalSendCount: number;
  totalInStockCount: number;
  /** Backend property name is TotalAvailble */
  totalAvailble: number;
}
