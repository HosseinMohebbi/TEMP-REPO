import type { ProductUnit } from "@/Application/Domain/Enums/ProductUnit";

export interface GetProductStoragePositionItemServiceOutputDTO {
  StoragePositionId: number;
  StoragePositionName: string;
  StockId: number;
  StockName: string;
  Count: number;
  ProductUnit: ProductUnit;
}

export interface GetProductStoragePositionsServiceOutputDTO {
  ProductId: number;
  ProductName: string;
  ProductCode: string | null;
  ColorId: number;
  SizeUnitId: number;
  StoragePositions: GetProductStoragePositionItemServiceOutputDTO[];
}
