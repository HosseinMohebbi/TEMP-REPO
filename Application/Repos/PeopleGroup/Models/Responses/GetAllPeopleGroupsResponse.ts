export interface GetAllPeopleGroupsResponse {
  groupes: GetAllPeopleGroupsResponsePeopleGroupItem[];
  page: number;
  pageCount: number;
  totalCount: number;
}

export interface GetAllPeopleGroupsResponseProviderItem {
  id: number;
  name: string;
  type: number;
  isActive: boolean;
}

export interface GetAllPeopleGroupsResponsePeopleGroupItem {
  id: number;
  name: string;
  code: string | null;
  managerName: string;
  managerPhoneNumber: string;
  managerNationalId: string;
  cityId: number;
  city: string;
  provinceId: number;
  province: string;
  isActive: boolean;
  providers?: GetAllPeopleGroupsResponseProviderItem[] | null;
}
