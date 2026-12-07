import type { PricingPolicy } from "@/Application/Domain/Enums/PricingPolicy";

export type GetInventoryFiltersProviderOutputDTO = {
  Id: number;
  Name: string;
};

export type GetInventoryFiltersPositionOutputDTO = {
  Id: number;
  Name: string;
};

export type GetInventoryFiltersPolicyOutputDTO = {
  Id: PricingPolicy;
  Name: string;
};

export type GetInventoryFiltersOutputDTO = {
  Providers: GetInventoryFiltersProviderOutputDTO[];
  StoragePositions: GetInventoryFiltersPositionOutputDTO[];
  PricingPolicies: GetInventoryFiltersPolicyOutputDTO[];
};
