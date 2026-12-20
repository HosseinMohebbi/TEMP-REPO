/**
 * Mirrors Beresan.API.Models.Product.Request.GetAllProductsRequest.
 * Endpoint requires auth; results are limited to products whose
 * subcategories are allowed on the caller's people-group wallet.
 */
export interface GetAllProductsRequest {
  productId?: number;
  mainCategoryId?: number;
  subCategoryId?: number;
  serviceCostCategoryId?: number;
  searchQuery?: string;
  isAvailable?: boolean;
  page?: number;
  pageCount?: number;
}
