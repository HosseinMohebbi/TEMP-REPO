import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetAllProductsServiceInputDTO } from "../DTOs/Input/GetAllProductsServiceInputDTO";
import type { GetAllProductsServiceOutputDTO } from "../DTOs/Output/GetAllProductsServiceOutputDTO";

export class GetAllProductsService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetAll = async (
    input: GetAllProductsServiceInputDTO = {},
  ): Promise<GetAllProductsServiceOutputDTO> => {
    const pageSize = input.PageSize ?? 10;
    const response = await this.repo.Product.GetAll({
      productId: input.ProductId,
      status: input.Status,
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
        MainCategory: item.mainCategory
          ? {
              Id: item.mainCategory.id,
              Name: item.mainCategory.name ?? "",
            }
          : null,
        SubCategory: item.subCategory
          ? {
              Id: item.subCategory.id,
              Name: item.subCategory.name ?? "",
            }
          : null,
        AudienceGroup: item.audienceGroup ?? null,
        ProductUnit: item.productUnit ?? null,
        SizeUnit: item.sizeUnit ?? null,
        ProductBrand: item.productBrand
          ? {
              Id: item.productBrand.id,
              Name: item.productBrand.name ?? "",
            }
          : null,
        Type: item.type ?? "",
        Status: item.status ?? null,
        MainImageFileId:
          item.mainImageFileId && item.mainImageFileId > 0
            ? item.mainImageFileId
            : null,
      })),
      Page: response.page || 1,
      TotalPages: Math.max(response.pageCount || 1, 1),
      TotalCount: response.totalCount ?? 0,
      PageSize: pageSize,
    };
  };
}
