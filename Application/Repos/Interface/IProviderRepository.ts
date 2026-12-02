import type { CreateProviderResponse } from "@/Application/Repos/Models/CreateProviderResponse";
import type { GetAllProvidersResponse } from "@/Application/Repos/Models/GetAllProvidersResponse";

export type GetAllProvidersRequest = {
  searchQuery?: string;
  isActive?: boolean;
  providerType?: number;
  pricingPolicy?: number;
  page?: number;
  pageSize?: number;
};

export type CreateProviderRequest = {
  name: string;
  providerType: number;
  isActive: boolean;
  description: string;
  pricingPolicy: number;
  maxOrdersCount: number;
  isPublic: boolean;
  users: string[];
};

export interface IProviderRepository {
  GetAll: (request: GetAllProvidersRequest) => Promise<GetAllProvidersResponse>;
  Create: (request: CreateProviderRequest) => Promise<CreateProviderResponse>;
  Activate: (id: number) => Promise<void>;
  Deactivate: (id: number) => Promise<void>;
}
