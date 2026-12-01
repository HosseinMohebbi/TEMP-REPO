export interface UpdateUserServiceInputDTO {
  Id: number;
  Name: string;
  LastName: string;
  PhoneNumber: string;
  UserName: string;
  NationalId: string;
  Email?: string;
  ProvinceId: number;
  CityId: number;
  Address: string;
  PeopleGroupId?: number;
}
