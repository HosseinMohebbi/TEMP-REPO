export interface GetPeopleGroupResponseProviderItem {
  id: number;
  name: string;
  type?: number;
  isActive?: boolean;
}

export interface GetPeopleGroupResponse {
  id: number;
  name: string;
  code: string | null;
  providers: GetPeopleGroupResponseProviderItem[];
  managerUserId: number;
  provinceId: number;
  cityId: number;
  address: string;
}
