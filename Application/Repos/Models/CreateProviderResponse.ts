export type CreateProviderResponse = {
  providerId: number;
  users: Array<{
    id: number;
    name: string;
  }>;
};
