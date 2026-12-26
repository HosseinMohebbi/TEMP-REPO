import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetProductServiceOutputDTO } from "../DTOs/Output/GetProductServiceOutputDTO";

export class GetProductService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetById = async (productId: number): Promise<GetProductServiceOutputDTO> => {
    if (!Number.isFinite(productId) || productId <= 0) {
      throw new Error("شناسه کالا نامعتبر است.");
    }

    const response = await this.repo.Product.GetById(productId);

    return {
      ProductName: response.productName ?? "",
      ProductCode: response.productCode ?? null,
      Model: response.model?.trim() || "",
      Type:
        response.type?.trim() ||
        response.categories?.[0]?.subCategoryType?.name?.trim() ||
        "",
      ProductUnit: response.productUnit ?? null,
      ProductDescription: response.productDescription ?? "",
      BarcodeFileId:
        response.barcodeFileId && response.barcodeFileId > 0
          ? response.barcodeFileId
          : null,
      OurPrice:
        response.ourPrice != null && Number.isFinite(response.ourPrice)
          ? response.ourPrice
          : null,
      RealPrice:
        response.realPrice != null && Number.isFinite(response.realPrice)
          ? response.realPrice
          : null,
      Categories: (response.categories ?? []).map((category) => ({
        Id: category.id,
        Name: category.name ?? "",
        Code: category.code ?? "",
        SubCategory: category.subCategory
          ? {
              Id: category.subCategory.id,
              Name: category.subCategory.name ?? "",
              Code: category.subCategory.code ?? "",
            }
          : null,
        SubCategoryType: category.subCategoryType
          ? {
              Id: category.subCategoryType.id,
              Name: category.subCategoryType.name ?? "",
            }
          : null,
      })),
      Material: response.material
        ? {
            Id: response.material.id,
            Name: response.material.name ?? "",
          }
        : null,
      ServiceCostCategory: response.serviceCostCategory
        ? {
            Id: response.serviceCostCategory.id,
            Name: response.serviceCostCategory.name ?? "",
            ActiveCost: response.serviceCostCategory.activeCost ?? null,
          }
        : null,
      PeopleGroups: (response.peopleGroups ?? []).map((item) => ({
        Id: item.id,
        Name: item.name ?? "",
        Cost: item.cost ?? 0,
      })),
      Images: (response.images ?? [])
        .filter((item) => item.fileId && item.fileId > 0)
        .map((item) => ({
          Id: item.id,
          FileId: item.fileId,
          IsMain: Boolean(item.isMain),
        })),
    };
  };
}
