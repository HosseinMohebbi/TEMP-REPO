import type { GetAdminStockProductDetailsServiceInputDTO } from "../DTOs/Input/GetAdminStockProductDetailsServiceInputDTO";
import type { GetAdminStockProductDetailsServiceOutputDTO } from "../DTOs/Output/GetAdminStockProductDetailsServiceOutputDTO";

export interface IGetAdminStockProductDetailsService {
  GetDetails: (
    input: GetAdminStockProductDetailsServiceInputDTO,
  ) => Promise<GetAdminStockProductDetailsServiceOutputDTO>;
}
