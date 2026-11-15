export interface GetAllUsersResponse {
  data: GetAllUsersResponseItem[];
  page: number;
  totalPages?: number;
  pageCount?: number;
  totalCount: number;
  pageSize?: number;
}

export interface GetAllUsersResponseItem {
  id: number;
  firstName?: string;
  name?: string;
  lastName?: string;
  nationalId?: string;
  phoneNumber?: string;
  userName?: string;
  isActive: boolean;
}
