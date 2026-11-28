import { ProductUnit } from "@/Application/Domain/Enums/ProductUnit";
import { getProductUnitLabel } from "@/Domain/Contents/ProductContent";

export const UNIT_OPTIONS = [
  {
    id: ProductUnit.HALF_DOZEN,
    name: getProductUnitLabel(ProductUnit.HALF_DOZEN),
  },
  { id: ProductUnit.PACK, name: getProductUnitLabel(ProductUnit.PACK) },
  { id: ProductUnit.PAIR, name: getProductUnitLabel(ProductUnit.PAIR) },
  { id: ProductUnit.CARTON, name: getProductUnitLabel(ProductUnit.CARTON) },
] as const;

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
  UnitId: number;
  UnitName: string;
  UnitCount: number;
  ColorId: number;
  ColorName: string;
  SizeUnitId: number;
  SizeUnitName: string;
  ReceivedItemCount: string;
  MaxPerOrder: string;
  Description: string;
};

export type WarehouseReceiptColorOption = {
  id: number;
  name: string;
};

export type WarehouseReceiptSizeUnitOption = {
  id: number;
  name: string;
};

export type WarehouseReceiptProductOption = {
  id: number;
  name: string;
  code: string;
  productUnit: ProductUnit;
  productUnitCount: number;
};

export type WarehouseReceiptStockOption = {
  id: number;
  name: string;
};

export type WarehouseReceiptStoragePositionOption = {
  id: number;
  name: string;
};

export function computeReceivedItemCount(
  quantity: string,
  unitCount: number,
): string {
  const parsedQuantity = Number(quantity);
  if (
    !Number.isFinite(parsedQuantity) ||
    parsedQuantity <= 0 ||
    !Number.isFinite(unitCount) ||
    unitCount <= 0
  ) {
    return "";
  }

  return String(parsedQuantity * unitCount);
}
