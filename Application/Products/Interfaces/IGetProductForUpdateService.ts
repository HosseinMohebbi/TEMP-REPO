import type { GetProductForUpdateServiceInputDTO } from "../DTOs/Input/GetProductForUpdateServiceInputDTO";
import type { GetProductForUpdateServiceOutputDTO } from "../DTOs/Output/GetProductForUpdateServiceOutputDTO";

export interface IGetProductForUpdateService {
  GetForUpdate: (
    input: GetProductForUpdateServiceInputDTO,
  ) => Promise<GetProductForUpdateServiceOutputDTO>;
}
