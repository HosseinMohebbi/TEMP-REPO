export interface GetProductForShopResponseNamedItem {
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

export interface GetProductForShopResponse {
  name: string;
  description: string;
  type: string;
  category: GetProductForShopResponseNamedItem;
  subCategory: GetProductForShopResponseNamedItem;
  brands: GetProductForShopResponseNamedItem[];
  sizes: GetProductForShopResponseNamedItem[];
  colors: GetProductForShopResponseNamedItem[];
  images: GetProductForShopResponseImageItem[];
  serviceCostGroup: GetProductForShopResponseServiceCostGroupItem;
}
