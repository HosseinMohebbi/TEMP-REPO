export interface GetAllProductsCountAndStoragePositionsProductItemDTO {
  Id: number;
  ImageFileId: number;
  Name: string;
  ProductCode: string;
  Stocks: string[];
  Count: number;
  StoragePositions: string[];
}

export interface GetAllProductsCountAndStoragePositionsServiceOutputDTO {
  Products: GetAllProductsCountAndStoragePositionsProductItemDTO[];
  PageNumber: number;
  PageSize: number;
  PageCount: number;
  TotalCount: number;
}
