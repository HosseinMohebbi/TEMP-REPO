export type WarehouseReceiptItem = {
  Id: string;
  ProductId: number;
  ProductName: string;
  ProductCode: string;
  StockName: string;
  StoragePosition: string;
  Quantity: string;
  UnitId: number;
  UnitName: string;
  ReceivedItemCount: string;
  ReceivedItemCountSecondary: string;
  MaxPerOrder: string;
  Description: string;
};

export type WarehouseReceiptProductOption = {
  id: number;
  name: string;
  code: string;
};

export const UNIT_OPTIONS = [
  { id: 1, name: "عدد" },
  { id: 2, name: "بسته" },
  { id: 3, name: "جفت" },
  { id: 4, name: "کارتن" },
  { id: 5, name: "نیم‌دوجین" },
] as const;
