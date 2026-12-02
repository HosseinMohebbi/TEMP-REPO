export interface GetAllProvidersItemServiceOutputDTO {
  Id: number;
  Name: string;
  ProviderType: number;
  ProviderTypeLabel: string;
  IsActive: boolean;
  IsPublic: boolean;
}

export interface GetAllProvidersServiceOutputDTO {
  Items: GetAllProvidersItemServiceOutputDTO[];
  Page: number;
  TotalPages: number;
  TotalCount: number;
  PageSize: number;
}
