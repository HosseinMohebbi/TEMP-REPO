export type GetAllProvidersItemResponse = {
  id: number;
  name: string;
  providerType: number;
  isActive: boolean;
};

export type GetAllProvidersResponse = {
  data: GetAllProvidersItemResponse[];
  page: number;
  totalPages: number;
  totalCount: number;
  pageSize: number;
};
