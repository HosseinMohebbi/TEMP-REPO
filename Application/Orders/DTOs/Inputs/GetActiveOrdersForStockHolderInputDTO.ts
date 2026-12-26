import type { PricingPolicy } from "@/Application/Domain/Enums/PricingPolicy";

export interface GetActiveOrdersForStockHolderInputDTO {
  PeopleGroupId?: number;
  ProductName?: string;
  ProviderId?: number;
  PricingPolicy?: PricingPolicy;
  SearchQuery?: string;
}
