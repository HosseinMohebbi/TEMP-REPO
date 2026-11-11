import { RegisterServiceInputDTO } from "../DTOs/Input/RegisterServiceInputDTO";
import { RegisterServiceOutputDTO } from "../DTOs/Output/RegisterServiceOutputDTO";

export interface IRegisterService {
  Register: (
    input: RegisterServiceInputDTO,
  ) => Promise<RegisterServiceOutputDTO>;
}
