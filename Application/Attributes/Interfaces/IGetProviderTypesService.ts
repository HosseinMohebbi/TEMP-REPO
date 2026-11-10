import { GetProviderTypesServiceOutputDTO } from "../DTOs/Output/GetProviderTypesServiceOutputDTO";

export interface IGetProviderTypesService {
  GetProviderTypes: () => Promise<GetProviderTypesServiceOutputDTO[]>;
}
