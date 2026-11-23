import type { ProductUnit } from "@/Application/Domain/Enums/ProductUnit";

export type GetProductsListForReceiptItemServiceOutputDTO = {
  Id: number;
  Name: string;
  ProductCode: string;
  ProductUnit: ProductUnit;
  ProductUnitCount: number;
};

export type GetProductsListForReceiptServiceOutputDTO = {
  Items: GetProductsListForReceiptItemServiceOutputDTO[];
};
