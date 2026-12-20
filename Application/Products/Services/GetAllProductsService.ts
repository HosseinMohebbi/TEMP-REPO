import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetAllProductsServiceInputDTO } from "../DTOs/Input/GetAllProductsServiceInputDTO";
import type {
  GetAllProductsItemServiceOutputDTO,
  GetAllProductsServiceOutputDTO,
} from "../DTOs/Output/GetAllProductsServiceOutputDTO";

const mapCategory = (
  item: { id: number; name?: string | null; code?: string | null } | null | undefined,
) =>
  item
    ? {
        Id: item.id,
        Name: item.name ?? "",
        Code: item.code ?? "",
      }
    : null;

const mapNamed = (
  item: { id: number; name?: string | null } | null | undefined,
) =>
  item
    ? {
        Id: item.id,
        Name: item.name ?? "",
      }
    : null;

const mapServiceCostCategory = (
  item:
    | { id: number; name?: string | null; price?: number | null }
    | null
    | undefined,
) =>
  item
    ? {
        Id: item.id,
        Name: item.name ?? "",
        Price:
          item.price != null && Number.isFinite(item.price) ? item.price : null,
      }
    : null;

export class GetAllProductsService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetAll = async (
    input: GetAllProductsServiceInputDTO = {},
  ): Promise<GetAllProductsServiceOutputDTO> => {
    const pageSize = input.PageSize ?? 10;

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

      const items: GetAllProductsItemServiceOutputDTO[] = (
        response.products ?? []
      ).map((item) => ({
        Id: item.id,
        ProductName: item.productName ?? "",
        ProductCode: item.productCode ?? null,
        MainCategory: mapCategory(item.mainCategory),
        SubCategory: mapCategory(item.subCategory),
        SubCategoryType: mapNamed(item.subCategoryType),
        AudienceGroup: item.audienceGroup ?? null,
        ProductUnit: item.productUnit ?? null,
        ProductBrand: mapNamed(item.productBrand),
        ServiceCostCategory: mapServiceCostCategory(item.serviceCostCategory),
        ServiceCost:
          item.serviceCostCategory?.price != null &&
          Number.isFinite(item.serviceCostCategory.price)
            ? item.serviceCostCategory.price
            : null,
        Type: item.subCategoryType?.name?.trim() || item.type || "",
        Status: item.status ?? null,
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
        AvailableCount: null,
        IsAvailable: null,
      }));

      return {
        Items: items,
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
      isAvailable: input.IsAvailable === true ? true : undefined,
      page: input.Page ?? 1,
      pageCount: pageSize,
    });

    const items: GetAllProductsItemServiceOutputDTO[] = (
      response.products ?? []
    ).map((item) => ({
      Id: item.id,
      ProductName: item.productName ?? "",
      ProductCode: item.productCode ?? null,
      MainCategory: mapCategory(item.mainCategory),
      SubCategory: mapCategory(item.subCategory),
      SubCategoryType: mapNamed(item.subCategoryType),
      AudienceGroup: item.audienceGroup ?? null,
      ProductUnit: item.productUnit ?? null,
      ProductBrand: mapNamed(item.productBrand),
      ServiceCostCategory: mapServiceCostCategory(item.serviceCostCategory),
      ServiceCost:
        item.serviceCost != null && Number.isFinite(item.serviceCost)
          ? item.serviceCost
          : null,
      Type: item.subCategoryType?.name?.trim() || item.type || "",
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
      AvailableCount:
        item.availableCount != null && Number.isFinite(item.availableCount)
          ? item.availableCount
          : null,
      IsAvailable: Boolean(item.isAvailable),
    }));

    return {
      Items: items,
      Page: response.page || 1,
      TotalPages: Math.max(response.pageCount || 1, 1),
      TotalCount: response.totalCount ?? 0,
      PageSize: pageSize,
    };
  };
}
