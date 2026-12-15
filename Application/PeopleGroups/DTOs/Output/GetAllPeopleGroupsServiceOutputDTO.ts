export interface GetAllPeopleGroupsProviderServiceOutputDTO {
  Id: number;
  Name: string;
  Type: number;
  IsActive: boolean;
}

export interface GetAllPeopleGroupsItemServiceOutputDTO {
  Id: number;
  Name: string;
  Code: string | null;
  ManagerName: string;
  ManagerPhoneNumber: string;
  ManagerNationalId: string;
  CityId: number;
  City: string;
  ProvinceId: number;
  Province: string;
  IsActive: boolean;
  Providers: GetAllPeopleGroupsProviderServiceOutputDTO[];
}

export interface GetAllPeopleGroupsServiceOutputDTO {
  Items: GetAllPeopleGroupsItemServiceOutputDTO[];
  Page: number;
  TotalPages: number;
  TotalCount: number;
  PageSize: number;
}
