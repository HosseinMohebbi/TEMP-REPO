export interface GetAllPeopleGroupsResponse {
  groupes: GetAllPeopleGroupsResponsePeopleGroupItem[];
  page: number;
  pageCount: number;
  totalCount: number;
}

export interface GetAllPeopleGroupsResponsePeopleGroupItem {
  id: number;
  name: string;
  managerName: string;
  managerPhoneNumber: string;
  managerNationalId: string;
  address: string;
  city: string;
  province: string;
  isActive: boolean;
}
