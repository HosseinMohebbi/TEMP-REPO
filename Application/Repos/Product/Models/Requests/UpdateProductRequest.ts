import { ProductAudienceGroup } from "@/Application/Domain/Enums/ProductAudienceGroup";
import { ProductUnit } from "@/Application/Domain/Enums/ProductUnit";

export interface UpdateProductRequestImageItem {
  id: number;
  isMain: boolean;
}

export interface UpdateProductRequest {
  name: string;
  mainCategoryId: number;
  subCategoryId: number;
  audienceGroup: ProductAudienceGroup;
  brandId: number;
  type: string;
  materialId?: number | null;
  details?: string | null;
  description?: string | null;
  serviceCostCategoryId: number;
  productUnit?: ProductUnit | null;
  imageItems: UpdateProductRequestImageItem[];
}
