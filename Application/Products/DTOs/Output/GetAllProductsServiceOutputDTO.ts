import type { ProductAudienceGroup } from "@/Application/Domain/Enums/ProductAudienceGroup";
import type { ProductSizeUnit } from "@/Application/Domain/Enums/ProductSizeUnit";
import type { ProductStatus } from "@/Application/Domain/Enums/ProductStatus";
import type { ProductUnit } from "@/Application/Domain/Enums/ProductUnit";

export type GetAllProductsItemServiceOutputDTO = {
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
  AudienceGroup: ProductAudienceGroup | null;
  ProductUnit: ProductUnit | null;
  SizeUnits: ProductSizeUnit[];
  /** @deprecated use SizeUnits */
  SizeUnit: ProductSizeUnit | null;
  Colors: Array<{
    Id: number;
    Name: string;
    MainColor: number;
  }>;
  ProductBrand: {
    Id: number;
    Name: string;
  } | null;
  Type: string;
  Status: ProductStatus | null;
  MainImageFileId: number | null;
  OurPrice: number | null;
  RealPrice: number | null;
  AvailableCount: number | null;
};

export type GetAllProductsServiceOutputDTO = {
  Items: GetAllProductsItemServiceOutputDTO[];
  Page: number;
  TotalPages: number;
  TotalCount: number;
  PageSize: number;
};
