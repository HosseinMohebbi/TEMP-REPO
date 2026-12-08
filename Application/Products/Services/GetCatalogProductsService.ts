import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetCatalogProductsServiceInputDTO } from "../DTOs/Input/GetCatalogProductsServiceInputDTO";
import type { GetCatalogProductsServiceOutputDTO } from "../DTOs/Output/GetCatalogProductsServiceOutputDTO";

export class GetCatalogProductsService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetAll = async (
    input: GetCatalogProductsServiceInputDTO = {},
  ): Promise<GetCatalogProductsServiceOutputDTO> => {
    const pageSize = input.PageSize ?? 8;
    const response = await this.repo.Product.GetAll({
      productId: input.ProductId,
      mainCategoryId: input.MainCategoryId,
      subCategoryId: input.SubCategoryId,
      serviceCostCategoryId: input.ServiceCostCategoryId,
      searchQuery: input.SearchQuery?.trim() || undefined,
      page: input.Page ?? 1,
      pageCount: pageSize,
    });

    return {
      Items: (response.products ?? []).map((item) => ({
        Id: item.id,
        ProductName: item.productName ?? "",
        ProductCode: item.productCode ?? null,
        MainCategory: item.mainCategory
          ? {
              Id: item.mainCategory.id,
              Name: item.mainCategory.name ?? "",
              Code: item.mainCategory.code ?? "",
            }
          : null,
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
        AudienceGroup: item.audienceGroup ?? null,
        ProductUnit: item.productUnit ?? null,
        ProductBrand: item.productBrand
          ? {
              Id: item.productBrand.id,
              Name: item.productBrand.name ?? "",
            }
          : null,
        ServiceCostCategory: item.serviceCostCategory
          ? {
              Id: item.serviceCostCategory.id,
              Name: item.serviceCostCategory.name ?? "",
              Price:
                item.serviceCostCategory.price != null &&
                Number.isFinite(item.serviceCostCategory.price)
                  ? item.serviceCostCategory.price
                  : null,
            }
          : null,
        ServiceCost:
          item.serviceCost != null && Number.isFinite(item.serviceCost)
            ? item.serviceCost
            : null,
        Type: item.subCategoryType?.name?.trim() || item.type || "",
        OurPrice:
          item.ourPrice != null && Number.isFinite(item.ourPrice)
            ? item.ourPrice
            : null,
        RealPrice:
          item.realPrice != null && Number.isFinite(item.realPrice)
            ? item.realPrice
            : null,
        MainImageFileId:
          item.mainImageFileId && item.mainImageFileId > 0
            ? item.mainImageFileId
            : null,
        AvailableCount:
          item.availableCount != null && Number.isFinite(item.availableCount)
            ? item.availableCount
            : null,
      })),
      Page: response.page || 1,
      TotalPages: Math.max(response.pageCount || 1, 1),
      TotalCount: response.totalCount ?? 0,
      PageSize: pageSize,
    };
  };
}
