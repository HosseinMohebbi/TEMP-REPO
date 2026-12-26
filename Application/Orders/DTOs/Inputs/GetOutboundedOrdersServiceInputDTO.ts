import type { PricingPolicy } from "@/Application/Domain/Enums/PricingPolicy";

export interface GetOutboundedOrdersServiceInputDTO {
  PeopleGroupId?: number;
  ProductName?: string;
  ProviderId?: number;
  PricingPolicy?: PricingPolicy;
  SearchQuery?: string;
}
