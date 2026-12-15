export interface UpdateUserServiceInputDTO {
  Id: number;
  Name: string;
  LastName: string;
  PhoneNumber: string;
  NationalId: string;
  Email?: string | null;
  PeopleGroupId?: number;
}
