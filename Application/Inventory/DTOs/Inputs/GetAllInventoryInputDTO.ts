import type { PricingPolicy } from "@/Application/Domain/Enums/PricingPolicy";

export interface GetAllInventoryInputDTO {
  ProductName?: string;
  ProductCode?: string;
  ProviderId?: number;
  StoragePositionId?: number;
  PricingPolicy?: PricingPolicy;
  Page?: number;
  PageSize?: number;
}
