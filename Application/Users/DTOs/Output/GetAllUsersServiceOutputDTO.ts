export interface GetAllUsersItemServiceOutputDTO {
  Id: number;
  FirstName: string;
  LastName: string;
  NationalId: string;
  PhoneNumber: string;
  UserName: string;
  IsActive: boolean;
}

export interface GetAllUsersServiceOutputDTO {
  Items: GetAllUsersItemServiceOutputDTO[];
  Page: number;
  TotalPages: number;
  TotalCount: number;
  PageSize: number;
}
