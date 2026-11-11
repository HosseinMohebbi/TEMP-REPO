export interface CreateProviderUsersResponse {
  users: CreateProviderUsersResponseUserItem[];
}

export interface CreateProviderUsersResponseUserItem {
  id: number;
  name: string;
}
