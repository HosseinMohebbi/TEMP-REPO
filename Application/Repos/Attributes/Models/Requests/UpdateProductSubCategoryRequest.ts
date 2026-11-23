export interface UpdateProductSubCategoryRequest {
  productSubCategoryName: string;
  code: string;
  imageFileId?: number | null;
  productCategoryId: number;
}
