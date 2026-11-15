import { ProductStatus } from "@/Application/Domain/Enums/ProductStatus";

export interface GetAllProductsRequest {
  productId?: number;
  status?: ProductStatus;
  mainCategoryId?: number;
  subCategoryId?: number;
  serviceCostCategoryId?: number;
  searchQuery?: string;
  page?: number;
  pageCount?: number;
}
