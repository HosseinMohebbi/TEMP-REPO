export interface GetProductSubCategoriesResponse {
  id: number;
  name: string;
  code: string;
  imageFileId: number | null;
  parentId: number;
  parentName: string;
  isActive?: boolean;
  IsActive?: boolean;
}
