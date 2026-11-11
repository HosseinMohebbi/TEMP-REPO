export type GetAllUsersItemResponse = {
  id: number;
  firstName: string;
  lastName: string;
  nationalId: string;
  phoneNumber: string;
  userName: string;
  isActive: boolean;
};

export type GetAllUsersResponse = {
  data: GetAllUsersItemResponse[];
  page: number;
  totalPages: number;
  totalCount: number;
  pageSize: number;
};
