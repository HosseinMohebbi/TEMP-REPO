import { ProductUnit } from "@/Application/Domain/Enums/ProductUnit";

export interface CreateStockReceiptRequestItem {
  productId: number;
  stockId: number;
  storagePositionId: number;
  count: number;
  productUnit: ProductUnit;
  colorId: number;
  sizeUnitId: number;
  description?: string | null;
}

export interface CreateStockReceiptRequest {
  entryDate: string;
  providerId: number;
  delivererName: string;
  sessionNumber: string;
  description?: string | null;
  items: CreateStockReceiptRequestItem[];
}