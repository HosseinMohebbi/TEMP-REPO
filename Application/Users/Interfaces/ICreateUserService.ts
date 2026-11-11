import type { CreateUserServiceInputDTO } from "../DTOs/Input/CreateUserServiceInputDTO";
import type { CreateUserServiceOutputDTO } from "../DTOs/Output/CreateUserServiceOutputDTO";

export interface ICreateUserService {
  Create: (
    input: CreateUserServiceInputDTO,
  ) => Promise<CreateUserServiceOutputDTO>;
}
