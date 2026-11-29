import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";

export type ProductUnitsListItemDTO = {
  ProductId: number;
  Unit: {
    Id: number;
    Name: string;
    Count: number;
  };
};

export class GetProductUnitsListService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetByProductId = async (
    productId: number,
  ): Promise<ProductUnitsListItemDTO> => {
    const response = await this.repo.Product.GetUnitsList(productId);

    return {
      ProductId: response.productId,
      Unit: {
        Id: response.unit?.id ?? 0,
        Name: response.unit?.name ?? "",
        Count: response.unit?.count ?? 0,
      },
    };
  };
}
