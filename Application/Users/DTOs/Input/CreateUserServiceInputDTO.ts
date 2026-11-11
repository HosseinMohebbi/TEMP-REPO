export interface CreateUserServiceInputDTO {
  UserName: string;
  FirstName: string;
  LastName: string;
  NationalId: string;
  PhoneNumber: string;
  Email?: string;
}
