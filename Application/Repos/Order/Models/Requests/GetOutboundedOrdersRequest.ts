import type { PricingPolicy } from "@/Application/Domain/Enums/PricingPolicy";

export interface GetOutboundedOrdersRequest {
  peopleGroupId?: number;
  productName?: string;
  providerId?: number;
  pricingPolicy?: PricingPolicy;
  searchQuery?: string;
}
