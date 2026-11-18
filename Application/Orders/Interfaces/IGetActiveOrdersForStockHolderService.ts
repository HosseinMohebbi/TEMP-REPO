import type { GetActiveOrdersForStockHolderInputDTO } from "../DTOs/Inputs/GetActiveOrdersForStockHolderInputDTO";
import type { GetActiveOrdersForStockHolderOutputDTO } from "../DTOs/Outputs/GetActiveOrdersForStockHolderOutputDTO";

export interface IGetActiveOrdersForStockHolderService {
  GetActive: (
    input?: GetActiveOrdersForStockHolderInputDTO,
  ) => Promise<GetActiveOrdersForStockHolderOutputDTO>;
}
