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
  audienceGroup: ProductAudienceGroup;
  brandId: number;
  materialId?: number | null;
  details?: string | null;
  description?: string | null;
  serviceCostCategoryId: number;
  productUnit?: ProductUnit | null;
  imageItems: UpdateProductRequestImageItem[];
}
