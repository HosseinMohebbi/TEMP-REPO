import type { ChangePasswordServiceInputDTO } from "../DTOs/Input/ChangePasswordServiceInputDTO";
import type { ChangePasswordServiceOutputDTO } from "../DTOs/Output/ChangePasswordServiceOutputDTO";

export interface IChangePasswordService {
  ChangePassword: (
    input: ChangePasswordServiceInputDTO,
  ) => Promise<ChangePasswordServiceOutputDTO>;
}
