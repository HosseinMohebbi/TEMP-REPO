import type { ProductStatus } from "@/Application/Domain/Enums/ProductStatus";

export interface GetAllProductsServiceInputDTO {
  ProductId?: number;
  Status?: ProductStatus;
  MainCategoryId?: number;
  SubCategoryId?: number;
  ServiceCostCategoryId?: number;
  SearchQuery?: string;
  /** When true, Product.GetAll returns only products allowed for the caller's people group. */
  IsAvailable?: boolean;
  Page?: number;
  PageSize?: number;
  /** Use Admin.GetAllProducts (status-aware). Shop uses Product.GetAll when false/omitted. */
  AdminList?: boolean;
}
