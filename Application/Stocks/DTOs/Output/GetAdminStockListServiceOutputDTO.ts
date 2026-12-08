export interface GetAdminStockListPositionItemDTO {
  Id: number;
  Name: string;
  Count: number;
}

export interface GetAdminStockListStockItemDTO {
  Id: number;
  Name: string;
  TotalCount: number;
  Positions: GetAdminStockListPositionItemDTO[];
}

export interface GetAdminStockListProductItemDTO {
  Id: number;
  Name: string;
  ProductCode: string;
  ImageFileId: number | null;
  Count: number;
  Stocks: GetAdminStockListStockItemDTO[];
}

export interface GetAdminStockListServiceOutputDTO {
  Items: GetAdminStockListProductItemDTO[];
  PageNumber: number;
  PageSize: number;
  PageCount: number;
  TotalCount: number;
}
