export type GetOrderOutboundItemsItemServiceOutputDTO = {
  Id: number;
  ProductId: number;
  Name: string;
  ProductCode: string | null;
  Provider: string;
  StoragePosition: string;
  Stock: string;
  ColorId: number;
  ColorName: string;
  SizeUnitId: number;
  SizeName: string;
  Count: number;
};

export type GetOrderOutboundItemsServiceOutputDTO = {
  StockOutboundId: number | null;
  Items: GetOrderOutboundItemsItemServiceOutputDTO[];
};
