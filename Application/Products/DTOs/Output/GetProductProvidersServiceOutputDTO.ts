import type { PricingPolicy } from "@/Application/Domain/Enums/PricingPolicy";

export type GetProductProvidersPricingPolicyServiceOutputDTO = {
  PricingPolicy: PricingPolicy;
  Discount: number;
};

export type GetProductProvidersItemServiceOutputDTO = {
  InStock: number;
  MaxOrdersCount: number;
  PricingPolicy: GetProductProvidersPricingPolicyServiceOutputDTO;
  AvailableBalance: number;
  ApplicantPrice: number;
};

export type GetProductProvidersServiceOutputDTO = {
  Providers: GetProductProvidersItemServiceOutputDTO[];
};
