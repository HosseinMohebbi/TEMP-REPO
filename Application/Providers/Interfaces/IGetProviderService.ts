import type { GetProviderServiceInputDTO } from "../DTOs/Input/GetProviderServiceInputDTO";
import type { GetProviderServiceOutputDTO } from "../DTOs/Output/GetProviderServiceOutputDTO";

export interface IGetProviderService {
  Get: (
    input: GetProviderServiceInputDTO,
  ) => Promise<GetProviderServiceOutputDTO>;
}
