import type { ProductAudienceGroup } from "@/Application/Domain/Enums/ProductAudienceGroup";
import type { ProductStatus } from "@/Application/Domain/Enums/ProductStatus";
import type { ProductUnit } from "@/Application/Domain/Enums/ProductUnit";

export type GetAllProductsNamedItemServiceOutputDTO = {
  Id: number;
  Name: string;
};

export type GetAllProductsCategoryItemServiceOutputDTO = {
  Id: number;
  Name: string;
  Code: string;
};

export type GetAllProductsServiceCostCategoryServiceOutputDTO = {
  Id: number;
  Name: string;
  Price: number | null;
};

export type GetAllProductsItemServiceOutputDTO = {
  Id: number;
  ProductName: string;
  ProductCode: string | null;
  MainCategory: GetAllProductsCategoryItemServiceOutputDTO | null;
  SubCategory: GetAllProductsCategoryItemServiceOutputDTO | null;
  SubCategoryType: GetAllProductsNamedItemServiceOutputDTO | null;
  AudienceGroup: ProductAudienceGroup | null;
  ProductUnit: ProductUnit | null;
  ProductBrand: GetAllProductsNamedItemServiceOutputDTO | null;
  ServiceCostCategory: GetAllProductsServiceCostCategoryServiceOutputDTO | null;
  ServiceCost: number | null;
  Type: string;
  Status: ProductStatus | null;
  MainImageFileId: number | null;
  OurPrice: number | null;
  RealPrice: number | null;
  AvailableCount: number | null;
  IsAvailable: boolean | null;
};

export type GetAllProductsServiceOutputDTO = {
  Items: GetAllProductsItemServiceOutputDTO[];
  Page: number;
  TotalPages: number;
  TotalCount: number;
  PageSize: number;
};
