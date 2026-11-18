export interface GetAllProductsRequest {
  productId?: number;
  mainCategoryId?: number;
  subCategoryId?: number;
  serviceCostCategoryId?: number;
  searchQuery?: string;
  page?: number;
  pageCount?: number;
}
