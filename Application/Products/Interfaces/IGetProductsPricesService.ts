import type { GetProductsPricesServiceInputDTO } from "../DTOs/Input/GetProductsPricesServiceInputDTO";
import type { GetProductsPricesServiceOutputDTO } from "../DTOs/Output/GetProductsPricesServiceOutputDTO";

export interface IGetProductsPricesService {
  GetPrices: (
    input: GetProductsPricesServiceInputDTO,
  ) => Promise<GetProductsPricesServiceOutputDTO>;
}
