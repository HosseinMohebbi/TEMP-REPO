export interface GetProductForShopResponseNamedItem {
  id: number;
  name: string;
}

export interface GetProductForShopResponseCategoryItem {
  id: number;
  name: string;
  code: string;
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

export interface GetProductForShopResponse {
  name: string;
  description: string;
  type: string;
  productCode: string | null;
  category: GetProductForShopResponseCategoryItem;
  subCategory: GetProductForShopResponseCategoryItem;
  brands: GetProductForShopResponseNamedItem[];
  sizes: GetProductForShopResponseNamedItem[];
  colors: GetProductForShopResponseNamedItem[];
  images: GetProductForShopResponseImageItem[];
  serviceCostGroup: GetProductForShopResponseServiceCostGroupItem;
}
