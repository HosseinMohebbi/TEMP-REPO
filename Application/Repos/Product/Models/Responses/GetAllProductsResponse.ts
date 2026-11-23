import { ProductAudienceGroup } from "@/Application/Domain/Enums/ProductAudienceGroup";
import { ProductSizeUnit } from "@/Application/Domain/Enums/ProductSizeUnit";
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
  productBrand: GetAllProductsResponseProductBrandItem | null;
  type: string;
  ourPrice: number | null;
  realPrice: number | null;
  mainImageFileId: number | null;
}

export interface GetAllProductsResponse {
  products: GetAllProductsResponseProductItem[];
  page: number;
  pageCount: number;
  totalCount: number;
}
