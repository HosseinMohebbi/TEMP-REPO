import type { CreateProviderServiceInputDTO } from "../DTOs/Input/CreateProviderServiceInputDTO";
import type { CreateProviderServiceOutputDTO } from "../DTOs/Output/CreateProviderServiceOutputDTO";

export interface ICreateProviderService {
  Create: (
    input: CreateProviderServiceInputDTO,
  ) => Promise<CreateProviderServiceOutputDTO>;
}
