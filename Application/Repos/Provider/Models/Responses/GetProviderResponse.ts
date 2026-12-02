import { PricingPolicy } from "@/Application/Domain/Enums/PricingPolicy";
import { ProviderType } from "@/Application/Domain/Enums/ProviderType";

export interface GetProviderResponse {
  id: number;
  name: string;
  providerType: ProviderType;
  isActive: boolean;
  description: string;
  pricingPolicy: PricingPolicy;
  discount: number;
  maxOrdersCount: number;
  isPublic: boolean;
}
