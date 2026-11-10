export interface CreateProviderResponse {
  providerId: number;
  users: CreateProviderResponseUserItem[];
}

export interface CreateProviderResponseUserItem {
  id: number;
  name: string;
}
