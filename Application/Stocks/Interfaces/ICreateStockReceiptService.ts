import type { CreateStockReceiptServiceInputDTO } from "../DTOs/Input/CreateStockReceiptServiceInputDTO";
import type { CreateStockReceiptServiceOutputDTO } from "../DTOs/Output/CreateStockReceiptServiceOutputDTO";

export interface ICreateStockReceiptService {
  Create: (
    input: CreateStockReceiptServiceInputDTO,
  ) => Promise<CreateStockReceiptServiceOutputDTO>;
}
