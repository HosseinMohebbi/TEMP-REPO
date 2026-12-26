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
  Type: string;
  AudienceGroup: ProductAudienceGroup;
  BrandId: number;
  MaterialId?: number | null;
  Details?: string | null;
  Description?: string | null;
  Model: string;
  ServiceCostCategoryId: number;
  ProductUnit?: ProductUnit | null;
  ImageItems: UpdateProductServiceImageItemInputDTO[];
}
