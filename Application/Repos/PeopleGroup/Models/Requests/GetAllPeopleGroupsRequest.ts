export interface GetAllPeopleGroupsRequest {
  searchQuery?: string | null;
  isActive?: boolean | null;
  page?: number;
  pageSize?: number;
}
