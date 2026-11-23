export interface CreateCategoryRequest {
  name: string;
  description: string;
  code: string;
  imageFileId?: number | null;
}
