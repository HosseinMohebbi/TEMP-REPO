export interface UpdateProviderResponseUserItem {
  id: number;
  name: string;
}

export interface UpdateProviderResponse {
  providerId: number;
  users: UpdateProviderResponseUserItem[];
}
