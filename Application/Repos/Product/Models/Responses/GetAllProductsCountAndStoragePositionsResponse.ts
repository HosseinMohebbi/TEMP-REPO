/** Mirrors Beresan.API.Models.Product.Response.GetAllProductsCountAndStoragePositionsResponse */
export interface GetAllProductsCountAndStoragePositionsProductItem {
  id: number;
  imageFileId: number;
  name: string;
  productCode: string;
  stocks: string[];
  count: number;
  storagePositions: string[];
}

export interface GetAllProductsCountAndStoragePositionsResponse {
  products: GetAllProductsCountAndStoragePositionsProductItem[];
  pageNumber: number;
  pageSize: number;
  pageCount: number;
  totalCount: number;
}
