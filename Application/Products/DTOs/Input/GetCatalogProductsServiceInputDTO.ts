export interface GetCatalogProductsServiceInputDTO {
  ProductId?: number;
  MainCategoryId?: number;
  SubCategoryId?: number;
  ServiceCostCategoryId?: number;
  SearchQuery?: string;
  Page?: number;
  PageSize?: number;
}
