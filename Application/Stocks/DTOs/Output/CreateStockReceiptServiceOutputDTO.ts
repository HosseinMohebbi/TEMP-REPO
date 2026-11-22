export interface CreateStockReceiptServiceProductOutputDTO {
  ProductName: string;
  Count: number;
}

export interface CreateStockReceiptServiceOutputDTO {
  Success: boolean;
  Message: string;
  ReceiptId: number | null;
  ProviderName: string | null;
  StockName: string | null;
  Products: CreateStockReceiptServiceProductOutputDTO[];
}
