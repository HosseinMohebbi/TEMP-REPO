import type { ProductUnit } from "@/Application/Domain/Enums/ProductUnit";

export interface GetProductsListForReceiptProductItem {
  id: number;
  name: string;
  productCode: string;
  productUnit: ProductUnit;
  productUnitCount: number;
}

export interface GetProductsListForReceiptResponse {
  products: GetProductsListForReceiptProductItem[];
}
