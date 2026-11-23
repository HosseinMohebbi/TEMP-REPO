export type GetProductForShopNamedItemServiceOutputDTO = {
  Id: number;
  Name: string;
};

export type GetProductForShopCategoryItemServiceOutputDTO = {
  Id: number;
  Name: string;
  Code: string;
};

export type GetProductForShopImageItemServiceOutputDTO = {
  Id: number;
  FileId: number;
  IsMain: boolean;
};

export type GetProductForShopServiceCostGroupServiceOutputDTO = {
  Id: number;
  Name: string;
  Price: number;
};

export type GetProductForShopServiceOutputDTO = {
  Name: string;
  Description: string;
  Type: string;
  ProductCode: string | null;
  Category: GetProductForShopCategoryItemServiceOutputDTO | null;
  SubCategory: GetProductForShopCategoryItemServiceOutputDTO | null;
  Brands: GetProductForShopNamedItemServiceOutputDTO[];
  Sizes: GetProductForShopNamedItemServiceOutputDTO[];
  Colors: GetProductForShopNamedItemServiceOutputDTO[];
  Images: GetProductForShopImageItemServiceOutputDTO[];
  ServiceCostGroup: GetProductForShopServiceCostGroupServiceOutputDTO | null;
};
