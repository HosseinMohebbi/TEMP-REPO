import { ProductUnit } from "@/Application/Domain/Enums/ProductUnit";

export interface CreateStockReceiptRequestItem {
  productId: number;
  stockId: number;
  storagePositionId: number;
  count: number;
  productUnit: ProductUnit;
  description?: string | null;
}

export interface CreateStockReceiptRequest {
  entryDate: string;
  providerId: number;
  delivererName: string;
  sessionNumber: string;
  roleAssigmentId: number;
  description?: string | null;
  items: CreateStockReceiptRequestItem[];
}