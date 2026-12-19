import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";

export type ValidateSingleCartItemServiceInputDTO = {
  ProductId: number;
  ProviderId: number;
  ColorId: number;
  SizeUnitId: number;
  Count: number;
};

export class ValidateSingleCartItemService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  ValidateItem = async (input: ValidateSingleCartItemServiceInputDTO) => {
    const response = await this.repo.Cart.ValidateItem({
      productId: Number(input.ProductId),
      providerId: Number(input.ProviderId),
      colorId: Number(input.ColorId),
      sizeUnitId: Number(input.SizeUnitId),
      count: Math.floor(Number(input.Count)),
    });

    return {
      IsValid: Boolean(response.isValid),
      Errors: response.errors,
    };
  };
}
