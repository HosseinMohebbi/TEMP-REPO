import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetProductInventoryServiceInputDTO } from "../DTOs/Input/GetProductInventoryServiceInputDTO";
import type { GetProductInventoryServiceOutputDTO } from "../DTOs/Output/GetProductInventoryServiceOutputDTO";
import type { IGetProductInventoryService } from "../Interfaces/IGetProductInventoryService";

export class GetProductInventoryService implements IGetProductInventoryService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetInventory = async (
    input: GetProductInventoryServiceInputDTO,
  ): Promise<GetProductInventoryServiceOutputDTO> => {
    if (!Number.isFinite(input.ProductId) || input.ProductId <= 0) {
      throw new Error("شناسه محصول نامعتبر است.");
    }

    const response = await this.repo.Product.GetInventory(input.ProductId);

    return {
      ProductName: response.productName ?? "",
      CategoryName: response.categoryName ?? "",
      SubCategoryName: response.subCategoryName ?? "",
      CategoryTypeName: response.categoryTypeName ?? "",
      ProductCode: response.productCode ?? "",
      ProductSizeUnit: response.productSizeUnit ?? "",
      MaterialName: response.materialName ?? "",
      Sizes: response.sizes ?? [],
      Variants: (response.variants ?? []).map((variant) => ({
        Id: variant.id,
        ColorName: variant.colorName ?? "",
        SizeName: variant.sizeName ?? "",
        Quantity: variant.quantity ?? 0,
      })),
      AudienceTypeName: response.audienceTypeNAme ?? "",
      BrandName: response.brandName ?? "",
      CostCategoryGroupName: response.costCategoryGroupName ?? "",
      Description: response.description ?? "",
      Detail: response.detail ?? "",
      BarcodeFileId:
        response.barcodeFileId && response.barcodeFileId > 0
          ? response.barcodeFileId
          : null,
      Count: response.count ?? 0,
    };
  };
}
