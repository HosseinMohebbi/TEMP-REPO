export interface CreateUserServiceInputDTO {
  FirstName: string;
  LastName: string;
  NationalId: string;
  PhoneNumber: string;
  Email?: string;
  ProvinceId: number;
  CityId: number;
  Address: string;
  PeopleGroupId: number;
}
