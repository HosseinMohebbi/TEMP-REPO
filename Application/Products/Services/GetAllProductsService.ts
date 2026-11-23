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

    // Admin list (status filters) stays on Admin.GetAllProducts.
    // Shop / public product list uses Product.GetAll (prices + stock).
    if (input.AdminList || input.Status != null) {
      const response = await this.repo.Admin.GetAllProducts({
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
          AudienceGroup: item.audienceGroup ?? null,
          ProductUnit: item.productUnit ?? null,
          SizeUnits: item.sizeUnits ?? [],
          SizeUnit: item.sizeUnits?.[0] ?? null,
          Colors: (item.colors ?? []).map((color) => ({
            Id: color.id,
            Name: color.name ?? "",
            MainColor: color.mainColor,
          })),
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
          OurPrice: null,
          RealPrice: null,
          AvailableCount: null,
        })),
        Page: response.page || 1,
        TotalPages: Math.max(response.pageCount || 1, 1),
        TotalCount: response.totalCount ?? 0,
        PageSize: pageSize,
      };
    }

    const response = await this.repo.Product.GetAll({
      productId: input.ProductId,
      mainCategoryId: input.MainCategoryId,
      subCategoryId: input.SubCategoryId,
      serviceCostCategoryId: input.ServiceCostCategoryId,
      searchQuery: input.SearchQuery?.trim() || undefined,
      page: input.Page ?? 1,
      pageCount: pageSize,
    });

    const items = await Promise.all(
      (response.products ?? []).map(async (item) => {
        let availableCount: number | null = null;

        try {
          const stock = await this.repo.Product.GetAvailableCount(item.id);
          availableCount =
            stock.count != null && Number.isFinite(stock.count)
              ? stock.count
              : null;
        } catch {
          availableCount = null;
        }

        return {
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
          AudienceGroup: item.audienceGroup ?? null,
          ProductUnit: item.productUnit ?? null,
          SizeUnits: item.sizeUnits ?? [],
          SizeUnit: item.sizeUnits?.[0] ?? null,
          Colors: (item.colors ?? []).map((color) => ({
            Id: color.id,
            Name: color.name ?? "",
            MainColor: color.mainColor,
          })),
          ProductBrand: item.productBrand
            ? {
                Id: item.productBrand.id,
                Name: item.productBrand.name ?? "",
              }
            : null,
          Type: item.type ?? "",
          Status: null,
          MainImageFileId:
            item.mainImageFileId && item.mainImageFileId > 0
              ? item.mainImageFileId
              : null,
          OurPrice:
            item.ourPrice != null && Number.isFinite(item.ourPrice)
              ? item.ourPrice
              : null,
          RealPrice:
            item.realPrice != null && Number.isFinite(item.realPrice)
              ? item.realPrice
              : null,
          AvailableCount: availableCount,
        };
      }),
    );

    return {
      Items: items,
      Page: response.page || 1,
      TotalPages: Math.max(response.pageCount || 1, 1),
      TotalCount: response.totalCount ?? 0,
      PageSize: pageSize,
    };
  };
}
