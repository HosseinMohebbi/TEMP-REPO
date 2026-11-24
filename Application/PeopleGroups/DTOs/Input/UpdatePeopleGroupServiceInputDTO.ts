export interface UpdatePeopleGroupServiceInputDTO {
  Id: number;
  Name: string;
  ProviderIds: number[];
  ManagerUserId: number;
  ProvinceId: number;
  CityId: number;
  Address: string;
  IsActive: boolean;
}
