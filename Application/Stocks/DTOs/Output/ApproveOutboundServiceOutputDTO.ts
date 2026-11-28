import type { StockOutboundStatus } from "@/Application/Domain/Enums/StockOutboundStatus";

export interface ApproveOutboundServiceOutputDTO {
  Id: number;
  Status: StockOutboundStatus;
  Message: string;
}
