import { ProductUnit } from "@/Application/Domain/Enums/ProductUnit";

export interface GetProductResponseCategorySubItem {
  id: number;
  name: string;
  code: string;
}

export interface GetProductResponseSubCategoryTypeItem {
  id: number;
  name: string;
}

export interface GetProductResponseCategoryItem {
  id: number;
  name: string;
  code: string;
  /** Derived from Product.SubCategoryType.SubCategory */
  subCategory: GetProductResponseCategorySubItem | null;
  subCategoryType: GetProductResponseSubCategoryTypeItem | null;
}

export interface GetProductResponseNamedItem {
  id: number;
  name: string;
}

export interface GetProductResponsePeopleGroupItem {
  id: number;
  name: string;
  cost: number;
}

export interface GetProductResponseServiceCostCategoryItem {
  id: number;
  name: string;
  activeCost: number | null;
}

export interface GetProductResponseImageItem {
  id: number;
  fileId: number;
  isMain: boolean;
}

/** Mirrors Beresan.API.Models.Product.Response.GetProductResponse */
export interface GetProductResponse {
  productName: string;
  productCode: string | null;
  model?: string | null;
  type?: string | null;
  productUnit: ProductUnit | null;
  productDescription: string | null;
  barcodeFileId: number | null;
  ourPrice: number | null;
  realPrice: number | null;
  categories: GetProductResponseCategoryItem[];
  material: GetProductResponseNamedItem | null;
  serviceCostCategory: GetProductResponseServiceCostCategoryItem;
  peopleGroups: GetProductResponsePeopleGroupItem[];
  images: GetProductResponseImageItem[];
}
