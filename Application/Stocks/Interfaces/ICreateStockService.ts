import type { CreateStockServiceInputDTO } from "../DTOs/Input/CreateStockServiceInputDTO";
import type { CreateStockServiceOutputDTO } from "../DTOs/Output/CreateStockServiceOutputDTO";

export interface ICreateStockService {
  Create: (
    input: CreateStockServiceInputDTO,
  ) => Promise<CreateStockServiceOutputDTO>;
}
