import { ProductAudienceGroup } from "@/Application/Domain/Enums/ProductAudienceGroup";
import { ProductUnit } from "@/Application/Domain/Enums/ProductUnit";

interface CreateProductRequestImageItem {
  id: number;
  isMain: boolean;
}

export interface CreateProductRequest {
  name: string;
  mainCategoryId: number;
  subCategoryId: number;
  audienceGroup: ProductAudienceGroup;
  brandId: number;
  type: string;
  materialId?: number | null;
  details: string;
  description: string;
  serviceCostCategoryId: number;
  productUnit?: ProductUnit | null;
  imageItems: CreateProductRequestImageItem[];
}
