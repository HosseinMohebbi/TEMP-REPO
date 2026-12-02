import { ProviderType } from "@/Application/Domain/Enums/ProviderType";

export interface GetAllProvidersResponse {
  data: GetAllProvidersResponseProviderItem[];
  page: number;
  totalPages: number;
  totalCount: number;
  pageSize: number;
}

export interface GetAllProvidersResponseProviderItem {
  id: number;
  name: string;
  providerType: ProviderType;
  isActive: boolean;
  isPublic: boolean;
}
