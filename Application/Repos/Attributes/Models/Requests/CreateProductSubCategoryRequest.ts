export interface CreateProductSubCategoryRequest {
  productSubCategoryName: string;
  code: string;
  imageFileId?: number | null;
  productCategoryId: number;
  importAllMaterials?: boolean;
}
