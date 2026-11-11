import type { GetAllProvidersServiceInputDTO } from "../DTOs/Input/GetAllProvidersServiceInputDTO";
import type { GetAllProvidersServiceOutputDTO } from "../DTOs/Output/GetAllProvidersServiceOutputDTO";

export interface IGetAllProvidersService {
  GetAll: (
    input?: GetAllProvidersServiceInputDTO,
  ) => Promise<GetAllProvidersServiceOutputDTO>;
}
