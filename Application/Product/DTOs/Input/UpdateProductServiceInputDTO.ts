import type { ProductAudienceGroup } from "@/Application/Domain/Enums/ProductAudienceGroup";
import type { ProductUnit } from "@/Application/Domain/Enums/ProductUnit";

export interface UpdateProductServiceImageItemInputDTO {
  Id: number;
  IsMain: boolean;
}

export interface UpdateProductServiceInputDTO {
  Id: number;
  Name: string;
  MainCategoryId: number;
  SubCategoryTypeId: number;
  AudienceGroup: ProductAudienceGroup;
  BrandId: number;
  MaterialId?: number | null;
  Details?: string | null;
  Description?: string | null;
  ServiceCostCategoryId: number;
  ProductUnit?: ProductUnit | null;
  ImageItems: UpdateProductServiceImageItemInputDTO[];
}
