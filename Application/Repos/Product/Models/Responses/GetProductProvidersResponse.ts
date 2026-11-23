import type { PricingPolicy } from "@/Application/Domain/Enums/PricingPolicy";

export interface GetProductProvidersResponsePricingPolicyItem {
  pricingPolicy: PricingPolicy;
  discount: number;
}

export interface GetProductProvidersResponseProviderItem {
  id: number;
  name: string;
  inStock: number;
  maxOrdersCount: number;
  pricingPolicy: GetProductProvidersResponsePricingPolicyItem;
  /** Backend typo: AvailbleBalance */
  availbleBalance: number;
  applicantPrice: number;
}

export interface GetProductProvidersResponse {
  providers: GetProductProvidersResponseProviderItem[];
}
