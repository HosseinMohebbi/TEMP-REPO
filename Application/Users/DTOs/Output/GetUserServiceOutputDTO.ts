export interface GetUserServiceOutputDTO {
  UserName: string;
  FirstName: string;
  LastName: string;
  PhoneNumber: string;
  NationalId: string;
  ProvinceId: number;
  ProvinceName: string;
  CityId: number;
  CityName: string;
  Address: string;
  PeopleGroupId: number | null;
  PeopleGroupName: string | null;
}
