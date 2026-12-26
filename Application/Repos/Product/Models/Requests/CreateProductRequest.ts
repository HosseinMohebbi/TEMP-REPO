import { ProductAudienceGroup } from "@/Application/Domain/Enums/ProductAudienceGroup";
import { ProductUnit } from "@/Application/Domain/Enums/ProductUnit";

interface CreateProductRequestImageItem {
  id: number;
  isMain: boolean;
}

/** Mirrors Beresan.API.Models.Product.Request.CreateProductRequest */
export interface CreateProductRequest {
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
  imageItems: CreateProductRequestImageItem[];
}
