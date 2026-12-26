import type { ProductUnit } from "@/Application/Domain/Enums/ProductUnit";

export type GetProductForShopNamedItemServiceOutputDTO = {
  Id: number;
  Name: string;
};

export type GetProductForShopCategoryItemServiceOutputDTO = {
  Id: number;
  Name: string;
  Code: string;
};

export type GetProductForShopImageItemServiceOutputDTO = {
  Id: number;
  FileId: number;
  IsMain: boolean;
};

export type GetProductForShopServiceCostGroupServiceOutputDTO = {
  Id: number;
  Name: string;
  Price: number;
};

export type GetProductForShopServiceOutputDTO = {
  Name: string;
  Description: string;
  Type: string;
  Model: string;
  ProductCode: string | null;
  ProductUnit: ProductUnit | null;
  Category: GetProductForShopCategoryItemServiceOutputDTO | null;
  SubCategory: GetProductForShopCategoryItemServiceOutputDTO | null;
  SubCategoryType: GetProductForShopNamedItemServiceOutputDTO | null;
  Brands: GetProductForShopNamedItemServiceOutputDTO[];
  Images: GetProductForShopImageItemServiceOutputDTO[];
  ServiceCostGroup: GetProductForShopServiceCostGroupServiceOutputDTO | null;
};
