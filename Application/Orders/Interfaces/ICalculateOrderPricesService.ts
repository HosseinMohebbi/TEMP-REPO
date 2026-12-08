import type { CalculateOrderPricesServiceInputDTO } from "../DTOs/Inputs/CalculateOrderPricesServiceInputDTO";
import type { CalculateOrderPricesServiceOutputDTO } from "../DTOs/Outputs/CalculateOrderPricesServiceOutputDTO";

export interface ICalculateOrderPricesService {
  CalculatePrices: (
    input: CalculateOrderPricesServiceInputDTO,
  ) => Promise<CalculateOrderPricesServiceOutputDTO>;
}
