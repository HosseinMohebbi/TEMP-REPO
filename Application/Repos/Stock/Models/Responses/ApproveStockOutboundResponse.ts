import type { StockOutboundStatus } from "@/Application/Domain/Enums/StockOutboundStatus";

export interface ApproveStockOutboundResponse {
  id: number;
  status: StockOutboundStatus;
}
