import type { UpdateProviderServiceInputDTO } from "../DTOs/Input/UpdateProviderServiceInputDTO";
import type { UpdateProviderServiceOutputDTO } from "../DTOs/Output/UpdateProviderServiceOutputDTO";

export interface IUpdateProviderService {
  Update: (
    input: UpdateProviderServiceInputDTO,
  ) => Promise<UpdateProviderServiceOutputDTO>;
}
