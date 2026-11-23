import { StockReceiptStatus } from "@/Application/Domain/Enums/StockReceiptStatus";

export interface CheckProductWithBarcodeResponse {
  receiptItemId: number;
  receiptId: number;
  productId: number;
  productName: string;
  productCode: string | null;
  barcodeCode: string;
  storagePositionId: number;
  count: number;
  isApproved: boolean;
  receiptStatus: StockReceiptStatus;
}