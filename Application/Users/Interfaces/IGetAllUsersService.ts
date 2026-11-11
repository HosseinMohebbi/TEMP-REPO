import type { GetAllUsersServiceInputDTO } from "../DTOs/Input/GetAllUsersServiceInputDTO";
import type { GetAllUsersServiceOutputDTO } from "../DTOs/Output/GetAllUsersServiceOutputDTO";

export interface IGetAllUsersService {
  GetAll: (
    input?: GetAllUsersServiceInputDTO,
  ) => Promise<GetAllUsersServiceOutputDTO>;
}
