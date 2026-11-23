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
  ReceivedItemCount: string;
  MaxPerOrder: string;
  Description: string;
};

export type WarehouseReceiptProductOption = {
  id: number;
  name: string;
  code: string;
};

export type WarehouseReceiptStockOption = {
  id: number;
  name: string;
};

export type WarehouseReceiptStoragePositionOption = {
  id: number;
  name: string;
};

export type WarehouseReceiptUnitOption = {
  id: number;
  name: string;
  count: number;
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
