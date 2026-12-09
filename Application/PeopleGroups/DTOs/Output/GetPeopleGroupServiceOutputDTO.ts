export interface GetPeopleGroupProviderServiceOutputDTO {
  Id: number;
  Name: string;
  Type?: number;
  IsActive?: boolean;
}

export interface GetPeopleGroupServiceOutputDTO {
  Id: number;
  Name: string;
  Code: string | null;
  Providers: GetPeopleGroupProviderServiceOutputDTO[];
  ManagerUserId: number;
  ProvinceId: number;
  CityId: number;
  Address: string;
}
