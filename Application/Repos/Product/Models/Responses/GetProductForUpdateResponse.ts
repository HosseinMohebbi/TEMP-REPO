import { ProductAudienceGroup } from "@/Application/Domain/Enums/ProductAudienceGroup";
import { ProductStatus } from "@/Application/Domain/Enums/ProductStatus";
import { ProductUnit } from "@/Application/Domain/Enums/ProductUnit";

export interface GetProductForUpdateResponseCategorySubItem {
  id: number;
  name: string;
  code: string;
}

export interface GetProductForUpdateResponseSubCategoryTypeItem {
  id: number;
  name: string;
}

export interface GetProductForUpdateResponseCategoryItem {
  id: number;
  name: string;
  code: string;
  subCategory: GetProductForUpdateResponseCategorySubItem | null;
  subCategoryType: GetProductForUpdateResponseSubCategoryTypeItem | null;
}

export interface GetProductForUpdateResponseNamedItem {
  id: number;
  name: string;
}

export interface GetProductForUpdateResponsePeopleGroupItem {
  id: number;
  name: string;
  cost: number;
}

export interface GetProductForUpdateResponseServiceCostCategoryItem {
  id: number;
  name: string;
  activeCost: number | null;
}

export interface GetProductForUpdateResponseImageItem {
  id: number;
  fileId: number;
  isMain: boolean;
}

/** Mirrors Beresan.API.Models.Product.Response.GetProductForUpdateResponse */
export interface GetProductForUpdateResponse {
  id: number;
  productName: string | null;
  productCode: string | null;
  model: string | null;
  type: string | null;
  audienceGroup: ProductAudienceGroup;
  productUnit: ProductUnit;
  details: string | null;
  productDescription: string | null;
  barcodeCode: string | null;
  barcodeFileId: number;
  status: ProductStatus;
  ourPrice: number | null;
  realPrice: number | null;
  mainCategoryId: number;
  subCategoryId: number;
  subCategoryTypeId: number;
  brandId: number;
  materialId: number | null;
  serviceCostCategoryId: number;
  categories: GetProductForUpdateResponseCategoryItem[] | null;
  brand: GetProductForUpdateResponseNamedItem | null;
  material: GetProductForUpdateResponseNamedItem | null;
  serviceCostCategory: GetProductForUpdateResponseServiceCostCategoryItem | null;
  peopleGroups: GetProductForUpdateResponsePeopleGroupItem[] | null;
  images: GetProductForUpdateResponseImageItem[] | null;
}
