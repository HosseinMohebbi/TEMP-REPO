import { ProductAudienceGroup } from "@/Application/Domain/Enums/ProductAudienceGroup";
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

interface GetAllProductsResponseSubCategoryTypeItem {
  id: number;
  name: string;
}

interface GetAllProductsResponseProductBrandItem {
  id: number;
  name: string;
}

interface GetAllProductsResponseServiceCostCategoryItem {
  id: number;
  name: string;
  price: number | null;
}

interface GetAllProductsResponseProductItem {
  id: number;
  productName: string;
  productCode: string | null;
  mainCategory: GetAllProductsResponseMainCategoryItem;
  /** Derived from Product.SubCategoryType.SubCategory */
  subCategory: GetAllProductsResponseSubCategoryItem;
  subCategoryType: GetAllProductsResponseSubCategoryTypeItem;
  audienceGroup: ProductAudienceGroup;
  productUnit: ProductUnit | null;
  productBrand: GetAllProductsResponseProductBrandItem;
  serviceCostCategory: GetAllProductsResponseServiceCostCategoryItem;
  /** Derived from Product.SubCategoryType.Name */
  type: string;
  status: ProductStatus;
  ourPrice: number | null;
  realPrice: number | null;
  mainImageFileId: number | null;
}

/** Mirrors Beresan.API.Models.Product.Response.GetAllProductForAdminResponse */
export interface GetAllProductsResponse {
  products: GetAllProductsResponseProductItem[];
  page: number;
  pageCount: number;
  totalCount: number;
}
