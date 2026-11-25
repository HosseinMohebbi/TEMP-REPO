import type { CreateOrderInputDTO } from "../DTOs/Inputs/CreateOrderInputDTO";
import type { CreateOrderOutputDTO } from "../DTOs/Outputs/CreateOrderOutputDTO";

export interface ICreateOrderService {
  Create: (input: CreateOrderInputDTO) => Promise<CreateOrderOutputDTO>;
}
