import type { PricingPolicy } from "@/Application/Domain/Enums/PricingPolicy";

export interface GetAllInventoryResponseItem {
  id: number;
  productId: number;
  productName: string;
  productCode: string;
  pictureFileId: number | null;
  stockId: number;
  stockName: string;
  currentCount: number;
  orderableCount: number;
  unitName: string;
  providerId: number;
  providerName: string;
  pricingPolicy: PricingPolicy;
  storagePositions: {
    id: number;
    name: string;
  }[];
}

export interface GetAllInventoryResponse {
  items: GetAllInventoryResponseItem[];
  page: number;
  pageCount: number;
  totalCount: number;
}
