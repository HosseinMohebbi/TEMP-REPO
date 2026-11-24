import { ProviderType } from "@/Application/Domain/Enums/ProviderType";

export interface GetAvailableProvidersResponseItem {
  id: number;
  name: string;
  providerType: ProviderType;
  isActive: boolean;
}

export interface GetAvailableProvidersResponse {
  providers: GetAvailableProvidersResponseItem[];
}
