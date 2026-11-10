import { LoginServiceInputDTO } from "../DTOs/Input/LoginServiceInputDTO";
import { LoginServiceOutputDTO } from "../DTOs/Output/LoginServiceOutputDTO";

export interface ILoginService {
  Login: (input: LoginServiceInputDTO) => Promise<LoginServiceOutputDTO>;
}
