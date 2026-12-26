import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetProductForShopServiceInputDTO } from "../DTOs/Input/GetProductForShopServiceInputDTO";
import type { GetProductForShopServiceOutputDTO } from "../DTOs/Output/GetProductForShopServiceOutputDTO";
import type { IGetProductForShopService } from "../Interfaces/IGetProductForShopService";

export class GetProductForShopService implements IGetProductForShopService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetForShop = async (
    input: GetProductForShopServiceInputDTO,
  ): Promise<GetProductForShopServiceOutputDTO> => {
    if (!Number.isFinite(input.ProductId) || input.ProductId <= 0) {
      throw new Error("شناسه کالا نامعتبر است.");
    }

    const response = await this.repo.Product.GetForShop(input.ProductId);

    return {
      Name: response.name ?? "",
      Description: response.description ?? "",
      Type:
        response.type?.trim() ||
        response.subCategoryType?.name?.trim() ||
        "",
      Model: response.model?.trim() || "",
      ProductCode: response.productCode ?? null,
      ProductUnit: response.productUnit ?? null,
      Category: response.category
        ? {
            Id: response.category.id,
            Name: response.category.name ?? "",
            Code: response.category.code ?? "",
          }
        : null,
      SubCategory: response.subCategory
        ? {
            Id: response.subCategory.id,
            Name: response.subCategory.name ?? "",
            Code: response.subCategory.code ?? "",
          }
        : null,
      SubCategoryType: response.subCategoryType
        ? {
            Id: response.subCategoryType.id,
            Name: response.subCategoryType.name ?? "",
          }
        : null,
      Brands: (response.brands ?? []).map((item) => ({
        Id: item.id,
        Name: item.name ?? "",
      })),
      Images: (response.images ?? [])
        .filter((item) => item.fileId && item.fileId > 0)
        .map((item) => ({
          Id: item.id,
          FileId: item.fileId,
          IsMain: Boolean(item.isMain),
        })),
      ServiceCostGroup: response.serviceCostGroup
        ? {
            Id: response.serviceCostGroup.id,
            Name: response.serviceCostGroup.name ?? "",
            Price: response.serviceCostGroup.price ?? 0,
          }
        : null,
    };
  };
}
