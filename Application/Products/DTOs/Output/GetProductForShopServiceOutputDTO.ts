export type GetProductForShopNamedItemServiceOutputDTO = {
  Id: number;
  Name: string;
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
  Category: GetProductForShopNamedItemServiceOutputDTO | null;
  SubCategory: GetProductForShopNamedItemServiceOutputDTO | null;
  Brands: GetProductForShopNamedItemServiceOutputDTO[];
  Sizes: GetProductForShopNamedItemServiceOutputDTO[];
  Colors: GetProductForShopNamedItemServiceOutputDTO[];
  Images: GetProductForShopImageItemServiceOutputDTO[];
  ServiceCostGroup: GetProductForShopServiceCostGroupServiceOutputDTO | null;
};
