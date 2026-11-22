import type { ProductUnit } from "@/Application/Domain/Enums/ProductUnit";

export interface CreateStockReceiptServiceItemInputDTO {
  ProductId: number;
  StockId: number;
  StoragePositionId: number;
  Count: number;
  ProductUnit: ProductUnit;
  Description?: string;
}

export interface CreateStockReceiptServiceInputDTO {
  EntryDate: string;
  ProviderId: number;
  DelivererName: string;
  SessionNumber: string;
  RoleAssigmentId: number;
  Description?: string;
  Items: CreateStockReceiptServiceItemInputDTO[];
}
