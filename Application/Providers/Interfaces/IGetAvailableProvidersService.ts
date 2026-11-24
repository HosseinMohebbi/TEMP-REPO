import type { GetAvailableProvidersServiceOutputDTO } from "../DTOs/Output/GetAvailableProvidersServiceOutputDTO";

export interface IGetAvailableProvidersService {
  GetAvailable: () => Promise<GetAvailableProvidersServiceOutputDTO>;
}
