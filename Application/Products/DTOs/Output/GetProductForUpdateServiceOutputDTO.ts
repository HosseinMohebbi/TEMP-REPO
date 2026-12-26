import type { ProductAudienceGroup } from "@/Application/Domain/Enums/ProductAudienceGroup";
import type { ProductStatus } from "@/Application/Domain/Enums/ProductStatus";
import type { ProductUnit } from "@/Application/Domain/Enums/ProductUnit";

export type GetProductForUpdateNamedItemServiceOutputDTO = {
  Id: number;
  Name: string;
};

export type GetProductForUpdateCategoryServiceOutputDTO = {
  Id: number;
  Name: string;
  Code: string;
  SubCategory: {
    Id: number;
    Name: string;
    Code: string;
  } | null;
  SubCategoryType: GetProductForUpdateNamedItemServiceOutputDTO | null;
};

export type GetProductForUpdatePeopleGroupServiceOutputDTO = {
  Id: number;
  Name: string;
  Cost: number;
};

export type GetProductForUpdateImageServiceOutputDTO = {
  Id: number;
  FileId: number;
  IsMain: boolean;
};

export type GetProductForUpdateServiceCostCategoryServiceOutputDTO = {
  Id: number;
  Name: string;
  ActiveCost: number | null;
};

export type GetProductForUpdateServiceOutputDTO = {
  Id: number;
  ProductName: string;
  ProductCode: string | null;
  Model: string;
  Type: string;
  AudienceGroup: ProductAudienceGroup | null;
  ProductUnit: ProductUnit | null;
  Details: string;
  ProductDescription: string;
  BarcodeCode: string | null;
  BarcodeFileId: number | null;
  Status: ProductStatus | null;
  OurPrice: number | null;
  RealPrice: number | null;
  MainCategoryId: number | null;
  SubCategoryId: number | null;
  SubCategoryTypeId: number | null;
  BrandId: number | null;
  MaterialId: number | null;
  ServiceCostCategoryId: number | null;
  Categories: GetProductForUpdateCategoryServiceOutputDTO[];
  Brand: GetProductForUpdateNamedItemServiceOutputDTO | null;
  Material: GetProductForUpdateNamedItemServiceOutputDTO | null;
  ServiceCostCategory: GetProductForUpdateServiceCostCategoryServiceOutputDTO | null;
  PeopleGroups: GetProductForUpdatePeopleGroupServiceOutputDTO[];
  Images: GetProductForUpdateImageServiceOutputDTO[];
};
