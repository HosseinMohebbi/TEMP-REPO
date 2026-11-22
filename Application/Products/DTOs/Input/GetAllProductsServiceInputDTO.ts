import type { ProductStatus } from "@/Application/Domain/Enums/ProductStatus";

export interface GetAllProductsServiceInputDTO {
  ProductId?: number;
  Status?: ProductStatus;
  MainCategoryId?: number;
  SubCategoryId?: number;
  ServiceCostCategoryId?: number;
  SearchQuery?: string;
  Page?: number;
  PageSize?: number;
  /** Use Admin.GetAllProducts (status-aware). Shop uses Product.GetAll when false/omitted. */
  AdminList?: boolean;
}
