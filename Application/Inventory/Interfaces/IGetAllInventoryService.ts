import type { GetAllInventoryInputDTO } from "../DTOs/Inputs/GetAllInventoryInputDTO";
import type { GetAllInventoryOutputDTO } from "../DTOs/Outputs/GetAllInventoryOutputDTO";

export interface IGetAllInventoryService {
  GetAll: (
    input?: GetAllInventoryInputDTO,
  ) => Promise<GetAllInventoryOutputDTO>;
}
