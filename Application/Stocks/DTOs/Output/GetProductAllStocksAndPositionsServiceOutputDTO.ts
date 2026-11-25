export interface GetProductAllStocksAndPositionsPositionItemServiceOutputDTO {
  Id: number;
  Name: string;
  Count: number;
}

export interface GetProductAllStocksAndPositionsStockItemServiceOutputDTO {
  Id: number;
  Name: string;
  Positions: GetProductAllStocksAndPositionsPositionItemServiceOutputDTO[];
}

export interface GetProductAllStocksAndPositionsProductItemServiceOutputDTO {
  Id: number;
  Name: string;
  ProductCode: string;
  PictureFileId: number;
  BrandName: string;
  Type: string;
  Count: number;
  UnitName: string;
  ColorName: string;
  SizeName: string;
  Stocks: GetProductAllStocksAndPositionsStockItemServiceOutputDTO[];
}

export interface GetProductAllStocksAndPositionsServiceOutputDTO {
  Items: GetProductAllStocksAndPositionsProductItemServiceOutputDTO[];
}
