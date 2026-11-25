import type { GetProductAvailableCountBySizeColorProviderServiceInputDTO } from "../DTOs/Input/GetProductAvailableCountBySizeColorProviderServiceInputDTO";
import type { GetProductAvailableCountBySizeColorProviderServiceOutputDTO } from "../DTOs/Output/GetProductAvailableCountBySizeColorProviderServiceOutputDTO";

export interface IGetProductAvailableCountBySizeColorProviderService {
  GetAvailableCount: (
    input: GetProductAvailableCountBySizeColorProviderServiceInputDTO,
  ) => Promise<GetProductAvailableCountBySizeColorProviderServiceOutputDTO>;
}
