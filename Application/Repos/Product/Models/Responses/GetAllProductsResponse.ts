import { ProductAudienceGroup } from "@/Application/Domain/Enums/ProductAudienceGroup";
import { ProductSizeUnit } from "@/Application/Domain/Enums/ProductSizeUnit";
import { ProductStatus } from "@/Application/Domain/Enums/ProductStatus";
import { ProductUnit } from "@/Application/Domain/Enums/ProductUnit";

interface GetAllProductsResponseMainCategoryItem {
  id: number;
  name: string;
}

interface GetAllProductsResponseSubCategoryItem {
  id: number;
  name: string;
}

interface GetAllProductsResponseProductBrandItem {
  id: number;
  name: string;
}

interface GetAllProductsResponseProductItem {
  id: number;
  productName: string;
  mainCategory: GetAllProductsResponseMainCategoryItem | null;
  subCategory: GetAllProductsResponseSubCategoryItem | null;
  audienceGroup: ProductAudienceGroup;
  productUnit: ProductUnit | null;
  sizeUnit: ProductSizeUnit | null;
  productBrand: GetAllProductsResponseProductBrandItem | null;
  type: string;
  status: ProductStatus;
  mainImageFileId: number | null;
}

export interface GetAllProductsResponse {
  products: GetAllProductsResponseProductItem[];
  page: number;
  pageCount: number;
  totalCount: number;
}
