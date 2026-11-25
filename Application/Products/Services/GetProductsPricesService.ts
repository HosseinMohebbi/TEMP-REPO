import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetProductsPricesServiceInputDTO } from "../DTOs/Input/GetProductsPricesServiceInputDTO";
import type { GetProductsPricesServiceOutputDTO } from "../DTOs/Output/GetProductsPricesServiceOutputDTO";
import type { IGetProductsPricesService } from "../Interfaces/IGetProductsPricesService";

export class GetProductsPricesService implements IGetProductsPricesService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetPrices = async (
    input: GetProductsPricesServiceInputDTO,
  ): Promise<GetProductsPricesServiceOutputDTO> => {
    const productIds = (input.ProductIds ?? []).filter(
      (id) => Number.isFinite(id) && id > 0,
    );

    if (productIds.length === 0) {
      return { Items: [] };
    }

    const response = await this.repo.Product.GetPrices({ productIds });

    return {
      Items: (response.items ?? []).map((item) => ({
        Id: item.id,
        OurPrice: item.ourPrice ?? 0,
        RealPrice: item.realPrice ?? 0,
      })),
    };
  };
}
