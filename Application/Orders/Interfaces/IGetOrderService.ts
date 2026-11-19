import type { GetOrderInputDTO } from "../DTOs/Inputs/GetOrderInputDTO";
import type { GetOrderOutputDTO } from "../DTOs/Outputs/GetOrderOutputDTO";

export interface IGetOrderService {
  GetById: (input: GetOrderInputDTO) => Promise<GetOrderOutputDTO>;
}
