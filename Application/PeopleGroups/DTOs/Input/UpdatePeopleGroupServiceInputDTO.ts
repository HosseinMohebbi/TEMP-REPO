export interface UpdatePeopleGroupServiceInputDTO {
  Id: number;
  Name: string;
  ProviderIds: number[];
  ManagerUserId: number;
  ProvinceId: number;
  CityId: number;
  IsActive: boolean;
}
