import { PricingPolicy } from "@/Application/Domain/Enums/PricingPolicy";

export interface GetActiveOrdersForStockHolderRequest {
  peopleGroupId?: number;
  productName?: string;
  providerId?: number;
  pricingPolicy?: PricingPolicy;
  searchQuery?: string;
}
