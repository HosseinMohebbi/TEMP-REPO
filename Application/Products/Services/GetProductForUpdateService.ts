import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetProductForUpdateServiceInputDTO } from "../DTOs/Input/GetProductForUpdateServiceInputDTO";
import type { GetProductForUpdateServiceOutputDTO } from "../DTOs/Output/GetProductForUpdateServiceOutputDTO";
import type { IGetProductForUpdateService } from "../Interfaces/IGetProductForUpdateService";

const toPositiveId = (value: number | null | undefined): number | null => {
  if (value == null || !Number.isFinite(value) || value <= 0) {
    return null;
  }

  return value;
};

export class GetProductForUpdateService implements IGetProductForUpdateService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetForUpdate = async (
    input: GetProductForUpdateServiceInputDTO,
  ): Promise<GetProductForUpdateServiceOutputDTO> => {
    if (!Number.isFinite(input.ProductId) || input.ProductId <= 0) {
      throw new Error("شناسه کالا نامعتبر است.");
    }

    const response = await this.repo.Product.GetForUpdate(input.ProductId);
    const category = response.categories?.[0] ?? null;

    return {
      Id: response.id,
      ProductName: response.productName ?? "",
      ProductCode: response.productCode ?? null,
      Model: response.model?.trim() || "",
      Type:
        response.type?.trim() ||
        category?.subCategoryType?.name?.trim() ||
        "",
      AudienceGroup: response.audienceGroup ?? null,
      ProductUnit: response.productUnit ?? null,
      Details: response.details ?? "",
      ProductDescription: response.productDescription ?? "",
      BarcodeCode: response.barcodeCode ?? null,
      BarcodeFileId:
        response.barcodeFileId && response.barcodeFileId > 0
          ? response.barcodeFileId
          : null,
      Status: response.status ?? null,
      OurPrice:
        response.ourPrice != null && Number.isFinite(response.ourPrice)
          ? response.ourPrice
          : null,
      RealPrice:
        response.realPrice != null && Number.isFinite(response.realPrice)
          ? response.realPrice
          : null,
      MainCategoryId: toPositiveId(response.mainCategoryId),
      SubCategoryId: toPositiveId(response.subCategoryId),
      SubCategoryTypeId: toPositiveId(response.subCategoryTypeId),
      BrandId:
        toPositiveId(response.brandId) ?? toPositiveId(response.brand?.id),
      MaterialId:
        toPositiveId(response.materialId) ?? toPositiveId(response.material?.id),
      ServiceCostCategoryId:
        toPositiveId(response.serviceCostCategoryId) ??
        toPositiveId(response.serviceCostCategory?.id),
      Categories: (response.categories ?? []).map((item) => ({
        Id: item.id,
        Name: item.name ?? "",
        Code: item.code ?? "",
        SubCategory: item.subCategory
          ? {
              Id: item.subCategory.id,
              Name: item.subCategory.name ?? "",
              Code: item.subCategory.code ?? "",
            }
          : null,
        SubCategoryType: item.subCategoryType
          ? {
              Id: item.subCategoryType.id,
              Name: item.subCategoryType.name ?? "",
            }
          : null,
      })),
      Brand: response.brand
        ? {
            Id: response.brand.id,
            Name: response.brand.name ?? "",
          }
        : null,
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
