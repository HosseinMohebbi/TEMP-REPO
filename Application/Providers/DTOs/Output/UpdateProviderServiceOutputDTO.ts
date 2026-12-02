export interface UpdateProviderServiceUserOutputDTO {
  Id: number;
  Name: string;
}

export interface UpdateProviderServiceOutputDTO {
  Success: boolean;
  Message: string;
  ProviderId: number | null;
  Users: UpdateProviderServiceUserOutputDTO[];
}
