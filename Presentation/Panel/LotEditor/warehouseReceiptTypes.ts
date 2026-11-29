import type { ProductUnit } from "@/Application/Domain/Enums/ProductUnit";

export type WarehouseReceiptProductOption = {
  id: number;
  name: string;
  code: string;
  productUnit: ProductUnit;
  productUnitCount: number;
};

export type WarehouseReceiptItem = {
  Id: string;
  ProductId: number;
  ProductName: string;
  ProductCode: string;
  StockId: number;
  StockName: string;
  StoragePositionId: number;
  StoragePosition: string;
  Quantity: string;
  ProductUnit: ProductUnit;
  ProductUnitName: string;
  SizeUnitId: number;
  SizeUnitName: string;
  ColorId: number;
  ColorName: string;
  MaxPerOrder: string;
  Description: string;
};
