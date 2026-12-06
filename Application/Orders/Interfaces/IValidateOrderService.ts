import { ValidateOrderServiceInputDTO } from "../DTOs/Inputs/ValidateOrderServiceInputDto";
import { ValidateOrderServiceOutputDTO } from "../DTOs/Outputs/ValidateOrderServiceOutputDTO";

export interface IValidateOrderService {
  ValidateOrder: (
    request: ValidateOrderServiceInputDTO,
  ) => Promise<ValidateOrderServiceOutputDTO>;
}
