import type { GetAllOrdersInputDTO } from "../DTOs/Inputs/GetAllOrdersInputDTO";
import type { GetAllOrdersOutputDTO } from "../DTOs/Outputs/GetAllOrdersOutputDTO";

export interface IGetAllOrdersService {
  GetAll: (input?: GetAllOrdersInputDTO) => Promise<GetAllOrdersOutputDTO>;
}
