export interface GetCategoriesResponse {
  id: number;
  name: string;
  description: string;
  code: string;
  imageFileId: number | string | null;
  isActive?: boolean;
  IsActive?: boolean;
}
