import type { GetProductStoragePositionsServiceInputDTO } from "../DTOs/Input/GetProductStoragePositionsServiceInputDTO";
import type { GetProductStoragePositionsServiceOutputDTO } from "../DTOs/Output/GetProductStoragePositionsServiceOutputDTO";

export interface IGetProductStoragePositionsService {
  GetByProductColorSize: (
    input: GetProductStoragePositionsServiceInputDTO,
  ) => Promise<GetProductStoragePositionsServiceOutputDTO>;
}
