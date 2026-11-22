import type { GetProductProvidersServiceInputDTO } from "../DTOs/Input/GetProductProvidersServiceInputDTO";
import type { GetProductProvidersServiceOutputDTO } from "../DTOs/Output/GetProductProvidersServiceOutputDTO";

export interface IGetProductProvidersService {
  GetProviders: (
    input: GetProductProvidersServiceInputDTO,
  ) => Promise<GetProductProvidersServiceOutputDTO>;
}
