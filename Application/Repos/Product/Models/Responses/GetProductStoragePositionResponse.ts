import { ProductUnit } from "@/Application/Domain/Enums/ProductUnit";

export interface GetProductStoragePositionResponseStoragePositionItem {
  storagePositionId: number;
  storagePositionName: string;
  stockId: number;
  stockName: string;
  count: number;
  productUnit: ProductUnit;
}

export interface GetProductStoragePositionResponse {
  productId: number;
  productName: string;
  productCode: string | null;
  colorId: number;
  sizeUnitId: number;
  storagePositions: GetProductStoragePositionResponseStoragePositionItem[];
}