export interface GetProviderUsersItemServiceOutputDTO {
  Id: number;
  Name: string;
  UserName: string;
}

export interface GetProviderUsersServiceOutputDTO {
  Users: GetProviderUsersItemServiceOutputDTO[];
}
