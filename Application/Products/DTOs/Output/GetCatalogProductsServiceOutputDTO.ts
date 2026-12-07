import type { ProductAudienceGroup } from "@/Application/Domain/Enums/ProductAudienceGroup";
import type { ProductUnit } from "@/Application/Domain/Enums/ProductUnit";

export type GetCatalogProductsItemServiceOutputDTO = {
  Id: number;
  ProductName: string;
  ProductCode: string | null;
  MainCategory: {
    Id: number;
    Name: string;
    Code: string;
  } | null;
  SubCategory: {
    Id: number;
    Name: string;
    Code: string;
  } | null;
  SubCategoryType: {
    Id: number;
    Name: string;
  } | null;
  AudienceGroup: ProductAudienceGroup | null;
  ProductUnit: ProductUnit | null;
  ProductBrand: {
    Id: number;
    Name: string;
  } | null;
  ServiceCostCategory: {
    Id: number;
    Name: string;
    Price: number | null;
  } | null;
  ServiceCost: number | null;
  Type: string;
  OurPrice: number | null;
  RealPrice: number | null;
  MainImageFileId: number | null;
  AvailableCount: number | null;
};

export type GetCatalogProductsServiceOutputDTO = {
  Items: GetCatalogProductsItemServiceOutputDTO[];
  Page: number;
  TotalPages: number;
  TotalCount: number;
  PageSize: number;
};
