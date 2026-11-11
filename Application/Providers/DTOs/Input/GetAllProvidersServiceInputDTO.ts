export interface GetAllProvidersServiceInputDTO {
  SearchQuery?: string;
  IsActive?: boolean;
  ProviderType?: number;
  PricingPolicy?: number;
  Page?: number;
  PageSize?: number;
}
