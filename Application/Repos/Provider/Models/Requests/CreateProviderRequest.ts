import { PricingPolicy } from "@/Application/Domain/Enums/PricingPolicy";
import { ProviderType } from "@/Application/Domain/Enums/ProviderType";

export interface CreateProviderRequest {
  name: string;
  providerType: ProviderType;
  isActive: boolean;
  description: string;
  pricingPolicy: PricingPolicy;
  discount?: number | null;
  maxOrdersCount: number;
  isPublic: boolean;
  users: string[];
}
