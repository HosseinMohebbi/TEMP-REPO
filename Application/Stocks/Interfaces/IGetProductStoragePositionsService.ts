import type { GetProductStoragePositionsServiceInputDTO } from "../DTOs/Input/GetProductStoragePositionsServiceInputDTO";
import type { GetProductStoragePositionsServiceOutputDTO } from "../DTOs/Output/GetProductStoragePositionsServiceOutputDTO";

export interface IGetProductStoragePositionsService {
  GetByProductId: (
    input: GetProductStoragePositionsServiceInputDTO,
  ) => Promise<GetProductStoragePositionsServiceOutputDTO>;
}
