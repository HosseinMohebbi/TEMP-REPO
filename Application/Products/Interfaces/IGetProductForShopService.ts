import type { GetProductForShopServiceInputDTO } from "../DTOs/Input/GetProductForShopServiceInputDTO";
import type { GetProductForShopServiceOutputDTO } from "../DTOs/Output/GetProductForShopServiceOutputDTO";

export interface IGetProductForShopService {
  GetForShop: (
    input: GetProductForShopServiceInputDTO,
  ) => Promise<GetProductForShopServiceOutputDTO>;
}
