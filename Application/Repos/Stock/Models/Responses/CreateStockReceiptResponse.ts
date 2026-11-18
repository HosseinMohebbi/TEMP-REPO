export interface CreateStockReceiptResponseProductItem {
  productName: string;
  count: number;
}

export interface CreateStockReceiptResponse {
  receiptId: number;
  providerName: string;
  stockName: string;
  products: CreateStockReceiptResponseProductItem[];
}