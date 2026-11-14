export interface GetAllUsersResponse {
  data: GetAllUsersResponseItem[];
  page: number;
  totalPages: number;
  totalCount: number;
  pageSize: number;
}

export interface GetAllUsersResponseItem {
  id: number;
  firstName: string;
  lastName: string;
  nationalId: string;
  phoneNumber: string;
  userName: string;
  isActive: boolean;
}
