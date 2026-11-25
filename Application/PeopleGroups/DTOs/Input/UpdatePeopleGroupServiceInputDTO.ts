export interface UpdatePeopleGroupServiceInputDTO {
  Id: number;
  Name: string;
  ProviderIds: number[];
  ManagerUserId: number;
  IsActive: boolean;
}
