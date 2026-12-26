import { ProductAudienceGroup } from "@/Application/Domain/Enums/ProductAudienceGroup";
import { ProductUnit } from "@/Application/Domain/Enums/ProductUnit";

export interface UpdateProductRequestImageItem {
  id: number;
  isMain: boolean;
}

/** Mirrors Beresan.API.Models.Product.Request.UpdateProductRequest */
export interface UpdateProductRequest {
  name: string;
  mainCategoryId: number;
  subCategoryTypeId: number;
  type: string;
  audienceGroup: ProductAudienceGroup;
  brandId: number;
  materialId?: number | null;
  details?: string | null;
  description?: string | null;
  model: string;
  serviceCostCategoryId: number;
  productUnit?: ProductUnit | null;
  imageItems: UpdateProductRequestImageItem[];
}
