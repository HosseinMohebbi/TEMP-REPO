import { ProductUnit } from "@/Application/Domain/Enums/ProductUnit";

export interface GetProductForShopResponseNamedItem {
  id: number;
  name: string;
}

export interface GetProductForShopResponseCategoryItem {
  id: number;
  name: string;
  code: string;
}

export interface GetProductForShopResponseSubCategoryTypeItem {
  id: number;
  name: string;
}

export interface GetProductForShopResponseImageItem {
  id: number;
  fileId: number;
  isMain: boolean;
}

export interface GetProductForShopResponseServiceCostGroupItem {
  id: number;
  name: string;
  price: number;
}

/** Mirrors Beresan.API.Models.Product.Response.GetProductForShopResponse */
export interface GetProductForShopResponse {
  name: string;
  description: string;
  type: string;
  model?: string | null;
  productCode: string | null;
  productUnit: ProductUnit | null;
  category: GetProductForShopResponseCategoryItem;
  /** Derived from Product.SubCategoryType.SubCategory */
  subCategory: GetProductForShopResponseCategoryItem;
  subCategoryType: GetProductForShopResponseSubCategoryTypeItem;
  brands: GetProductForShopResponseNamedItem[];
  images: GetProductForShopResponseImageItem[];
  serviceCostGroup: GetProductForShopResponseServiceCostGroupItem;
}
