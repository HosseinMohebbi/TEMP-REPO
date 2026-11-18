export interface GetProductResponseCategorySubItem {
  id: number;
  name: string;
}

export interface GetProductResponseCategoryItem {
  id: number;
  name: string;
  subCategory: GetProductResponseCategorySubItem | null;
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

export interface GetProductResponse {
  productName: string;
  productDescription: string;
  barcodeFileId: number | null;
  categories: GetProductResponseCategoryItem[];
  sizes: GetProductResponseNamedItem[];
  colors: GetProductResponseNamedItem[];
  material: GetProductResponseNamedItem | null;
  serviceCostCategory?: GetProductResponseServiceCostCategoryItem | null;
  peopleGroups: GetProductResponsePeopleGroupItem[];
  images: GetProductResponseImageItem[];
}
