import type { UpdateUserServiceInputDTO } from "../DTOs/Input/UpdateUserServiceInputDTO";
import type { UpdateUserServiceOutputDTO } from "../DTOs/Output/UpdateUserServiceOutputDTO";

export interface IUpdateUserService {
  Update: (
    input: UpdateUserServiceInputDTO,
  ) => Promise<UpdateUserServiceOutputDTO>;
}
