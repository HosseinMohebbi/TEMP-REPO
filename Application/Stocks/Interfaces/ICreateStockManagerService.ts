import type { CreateStockManagerServiceInputDTO } from "../DTOs/Input/CreateStockManagerServiceInputDTO";
import type { CreateStockManagerServiceOutputDTO } from "../DTOs/Output/CreateStockManagerServiceOutputDTO";

export interface ICreateStockManagerService {
  Create: (
    input: CreateStockManagerServiceInputDTO,
  ) => Promise<CreateStockManagerServiceOutputDTO>;
}
