import { PricingPolicy } from "@/Application/Domain/Enums/PricingPolicy";
import { ProviderType } from "@/Application/Domain/Enums/ProviderType";

export interface GetAllProvidersRequest {
  searchQuery?: string | null;
  isActive?: boolean | null;
  providerType?: ProviderType | null;
  pricingPolicy?: PricingPolicy | null;
  page?: number;
  pageSize?: number;
}
