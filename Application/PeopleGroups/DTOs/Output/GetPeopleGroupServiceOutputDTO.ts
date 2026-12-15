export interface GetPeopleGroupProviderServiceOutputDTO {
  Id: number;
  Name: string;
  Type?: number;
  IsActive?: boolean;
}

export interface GetPeopleGroupManagerServiceOutputDTO {
  Id: number;
  NationalId: string;
  FirstName: string;
  LastName: string;
  PhoneNumber: string;
}

export interface GetPeopleGroupServiceOutputDTO {
  Id: number;
  Name: string;
  Code: string | null;
  Providers: GetPeopleGroupProviderServiceOutputDTO[];
  ManagerUserId: number;
  Manager: GetPeopleGroupManagerServiceOutputDTO | null;
  ProvinceId: number;
  ProvinceName: string;
  CityId: number;
  CityName: string;
  IsActive: boolean;
}
