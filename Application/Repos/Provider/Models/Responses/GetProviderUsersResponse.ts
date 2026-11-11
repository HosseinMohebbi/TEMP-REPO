export interface GetProviderUsersResponse {
  users: GetProviderUsersResponseUserItem[];
}

export interface GetProviderUsersResponseUserItem {
  id: number;
  name: string;
  userName: string;
}
