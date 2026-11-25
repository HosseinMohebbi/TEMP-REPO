import type { GetOrderFullDetailServiceInputDTO } from "../DTOs/Inputs/GetOrderFullDetailServiceInputDTO";
import type { GetOrderFullDetailServiceOutputDTO } from "../DTOs/Outputs/GetOrderFullDetailServiceOutputDTO";

export interface IGetOrderFullDetailService {
  GetById: (
    input: GetOrderFullDetailServiceInputDTO,
  ) => Promise<GetOrderFullDetailServiceOutputDTO>;
}
