import { ProductAudienceGroup } from "@/Application/Domain/Enums/ProductAudienceGroup";
import { ProductSizeUnit } from "@/Application/Domain/Enums/ProductSizeUnit";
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
  colorId: number;
  brandId: number;
  type: string;
  materialId?: number | null;
  details: string;
  description: string;
  serviceCostCategoryId: number;
  productUnit?: ProductUnit | null;
  sizeUnit?: ProductSizeUnit | null;
  imageItems: CreateProductRequestImageItem[];
}
