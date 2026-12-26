import type { ProductUnit } from "@/Application/Domain/Enums/ProductUnit";

export type GetProductCategoryServiceOutputDTO = {
  Id: number;
  Name: string;
  Code: string;
  SubCategory: {
    Id: number;
    Name: string;
    Code: string;
  } | null;
  SubCategoryType: {
    Id: number;
    Name: string;
  } | null;
};

export type GetProductNamedItemServiceOutputDTO = {
  Id: number;
  Name: string;
};

export type GetProductPeopleGroupServiceOutputDTO = {
  Id: number;
  Name: string;
  Cost: number;
};

export type GetProductImageServiceOutputDTO = {
  Id: number;
  FileId: number;
  IsMain: boolean;
};

export type GetProductServiceCostCategoryServiceOutputDTO = {
  Id: number;
  Name: string;
  ActiveCost: number | null;
};

export type GetProductServiceOutputDTO = {
  ProductName: string;
  ProductCode: string | null;
  Model: string;
  Type: string;
  ProductUnit: ProductUnit | null;
  ProductDescription: string;
  BarcodeFileId: number | null;
  OurPrice: number | null;
  RealPrice: number | null;
  Categories: GetProductCategoryServiceOutputDTO[];
  Material: GetProductNamedItemServiceOutputDTO | null;
  ServiceCostCategory: GetProductServiceCostCategoryServiceOutputDTO | null;
  PeopleGroups: GetProductPeopleGroupServiceOutputDTO[];
  Images: GetProductImageServiceOutputDTO[];
};
