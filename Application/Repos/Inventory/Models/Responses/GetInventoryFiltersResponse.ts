import type { PricingPolicy } from "@/Application/Domain/Enums/PricingPolicy";

export interface GetInventoryFiltersResponseProviderItem {
  id: number;
  name: string;
}

export interface GetInventoryFiltersResponsePositionItem {
  id: number;
  name: string;
}

export interface GetInventoryFiltersResponsePolicyItem {
  id: PricingPolicy;
  name: string;
}

export interface GetInventoryFiltersResponse {
  providers: GetInventoryFiltersResponseProviderItem[];
  storagePositions: GetInventoryFiltersResponsePositionItem[];
  pricingPolicies: GetInventoryFiltersResponsePolicyItem[];
}
