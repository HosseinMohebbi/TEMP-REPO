import type { GetReceiptHistoryServiceInputDTO } from "../DTOs/Input/GetReceiptHistoryServiceInputDTO";
import type { GetReceiptHistoryServiceOutputDTO } from "../DTOs/Output/GetReceiptHistoryServiceOutputDTO";

export interface IGetReceiptHistoryService {
  GetHistory: (
    input: GetReceiptHistoryServiceInputDTO,
  ) => Promise<GetReceiptHistoryServiceOutputDTO>;
}
