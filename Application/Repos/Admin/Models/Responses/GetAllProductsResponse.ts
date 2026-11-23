import { ProductAudienceGroup } from "@/Application/Domain/Enums/ProductAudienceGroup";
import { ProductSizeUnit } from "@/Application/Domain/Enums/ProductSizeUnit";
import { ProductStatus } from "@/Application/Domain/Enums/ProductStatus";
import { ProductUnit } from "@/Application/Domain/Enums/ProductUnit";

interface GetAllProductsResponseMainCategoryItem {
  id: number;
  name: string;
  code: string;
}

interface GetAllProductsResponseSubCategoryItem {
  id: number;
  name: string;
  code: string;
}

interface GetAllProductsResponseProductBrandItem {
  id: number;
  name: string;
}

interface GetAllProductsResponseProductColorItem {
  id: number;
  name: string;
  mainColor: number;
}

interface GetAllProductsResponseProductItem {
  id: number;
  productName: string;
  productCode: string | null;
  mainCategory: GetAllProductsResponseMainCategoryItem;
  subCategory: GetAllProductsResponseSubCategoryItem;
  audienceGroup: ProductAudienceGroup;
  productUnit: ProductUnit | null;
  sizeUnits: ProductSizeUnit[];
  colors: GetAllProductsResponseProductColorItem[];
  productBrand: GetAllProductsResponseProductBrandItem;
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
