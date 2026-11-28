export interface GetStockReceiptProviderResponse {
  id: number;
  name: string;
}

export interface GetStockReceiptStockResponse {
  id: number;
  name: string;
}

export interface GetStockReceiptUserResponse {
  id: number;
  name: string;
}

export interface GetStockReceiptReceivedProductResponse {
  id: number;
  productName: string;
  productCode: string;
  count: number;
  unitSizeName: string;
  stockName: string;
  stockPosition: string;
}

export interface GetStockReceiptResponse {
  createdAt: string;
  delivererName: string;
  productTypeCount: number;
  productsCount: number;
  receiptCode: string;
  description: string;
  provider: GetStockReceiptProviderResponse;
  applicantUser: GetStockReceiptUserResponse;
  stock: GetStockReceiptStockResponse;
  receivedProducts: GetStockReceiptReceivedProductResponse[];
}
