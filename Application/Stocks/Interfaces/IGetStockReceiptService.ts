import type { GetStockReceiptServiceInputDTO } from "../DTOs/Input/GetStockReceiptServiceInputDTO";
import type { GetStockReceiptServiceOutputDTO } from "../DTOs/Output/GetStockReceiptServiceOutputDTO";

export interface IGetStockReceiptService {
  GetById: (
    input: GetStockReceiptServiceInputDTO,
  ) => Promise<GetStockReceiptServiceOutputDTO>;
}
