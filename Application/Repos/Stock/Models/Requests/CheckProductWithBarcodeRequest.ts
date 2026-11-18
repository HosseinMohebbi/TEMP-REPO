export interface CheckProductWithBarcodeRequest {
  barcodeCode: string;
  receiptId: number;
  count: number;
  storagePositionId: number;
}