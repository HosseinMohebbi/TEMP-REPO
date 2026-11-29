export type GetStockReceiptProviderServiceOutputDTO = {
  Id: number;
  Name: string;
};

export type GetStockReceiptStockServiceOutputDTO = {
  Id: number;
  Name: string;
};

export type GetStockReceiptUserServiceOutputDTO = {
  Id: number;
  Name: string;
};

export type GetStockReceiptReceivedProductServiceOutputDTO = {
  Id: number;
  ProductName: string;
  ProductCode: string;
  Count: number;
  UnitSizeName: string;
  StockName: string;
  StockPosition: string;
};

export type GetStockReceiptServiceOutputDTO = {
  CreatedAt: string;
  DelivererName: string;
  ProductTypeCount: number;
  ProductsCount: number;
  ReceiptCode: string;
  Description: string;
  Provider: GetStockReceiptProviderServiceOutputDTO;
  ApplicantUser: GetStockReceiptUserServiceOutputDTO;
  Stock: GetStockReceiptStockServiceOutputDTO;
  ReceivedProducts: GetStockReceiptReceivedProductServiceOutputDTO[];
};
