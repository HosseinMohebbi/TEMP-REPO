export interface GetAvailableProvidersItemServiceOutputDTO {
  Id: number;
  Name: string;
  ProviderType: number;
  ProviderTypeLabel: string;
  IsActive: boolean;
}

export interface GetAvailableProvidersServiceOutputDTO {
  Items: GetAvailableProvidersItemServiceOutputDTO[];
}
