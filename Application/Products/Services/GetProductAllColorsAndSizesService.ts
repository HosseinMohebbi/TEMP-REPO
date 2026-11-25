import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IProductRepository } from "@/Application/Repos/Product/Interface/IProductRepository";
import { ProductRepository } from "@/Infrastructure/Repositories/ProductRepository";
import type { GetProductAllColorsAndSizesServiceInputDTO } from "../DTOs/Input/GetProductAllColorsAndSizesServiceInputDTO";
import type { GetProductAllColorsAndSizesServiceOutputDTO } from "../DTOs/Output/GetProductAllColorsAndSizesServiceOutputDTO";
import type { IGetProductAllColorsAndSizesService } from "../Interfaces/IGetProductAllColorsAndSizesService";

export class GetProductAllColorsAndSizesService
  implements IGetProductAllColorsAndSizesService
{
  private readonly product: IProductRepository;

  constructor(http: IHttpMethod) {
    this.product = new ProductRepository(http);
  }

  GetAllColorsAndSizes = async (
    input: GetProductAllColorsAndSizesServiceInputDTO,
  ): Promise<GetProductAllColorsAndSizesServiceOutputDTO> => {
    if (!Number.isFinite(input.ProductId) || input.ProductId <= 0) {
      throw new Error("شناسه کالا نامعتبر است.");
    }

    if (!Number.isFinite(input.ProviderId) || input.ProviderId <= 0) {
      throw new Error("شناسه تأمین‌کننده نامعتبر است.");
    }

    const response = await this.product.GetAllColorsAndSizes(
      input.ProductId,
      input.ProviderId,
    );

    return {
      ProductId: response.productId,
      Colors: (response.colors ?? []).map((color) => ({
        Id: color.id,
        Name: color.name ?? "",
        Count: color.count ?? 0,
        Sizes: (color.sizes ?? []).map((size) => ({
          Id: size.id,
          Name: size.name ?? "",
          Count: size.count ?? 0,
        })),
      })),
    };
  };
}
