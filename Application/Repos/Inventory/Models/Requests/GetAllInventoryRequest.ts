import type { PricingPolicy } from "@/Application/Domain/Enums/PricingPolicy";

export interface GetAllInventoryRequest {
  productName?: string;
  productCode?: string;
  providerId?: number;
  storagePositionId?: number;
  pricingPolicy?: PricingPolicy;
  page?: number;
  pageCount?: number;
}
