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
  Address: string;
  City: string;
  Province: string;
  IsActive: boolean;
  IsPublic: boolean;
  Providers: GetAllPeopleGroupsProviderServiceOutputDTO[];
}

export interface GetAllPeopleGroupsServiceOutputDTO {
  Items: GetAllPeopleGroupsItemServiceOutputDTO[];
  Page: number;
  TotalPages: number;
  TotalCount: number;
  PageSize: number;
}
