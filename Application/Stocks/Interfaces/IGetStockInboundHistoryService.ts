import type { GetStockInboundHistoryServiceInputDTO } from "../DTOs/Input/GetStockInboundHistoryServiceInputDTO";
import type { GetStockInboundHistoryServiceOutputDTO } from "../DTOs/Output/GetStockInboundHistoryServiceOutputDTO";

export interface IGetStockInboundHistoryService {
  GetHistory: (
    input?: GetStockInboundHistoryServiceInputDTO,
  ) => Promise<GetStockInboundHistoryServiceOutputDTO>;
}
