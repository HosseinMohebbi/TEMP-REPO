export interface GetPeopleGroupResponseProviderItem {
  id: number;
  name: string;
}

export interface GetPeopleGroupResponseManager {
  id: number;
  nationalId: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
}

export interface GetPeopleGroupResponse {
  id: number;
  name: string;
  code: string | null;
  cityId: number;
  cityName: string;
  provinceId: number;
  provinceName: string;
  providers: GetPeopleGroupResponseProviderItem[];
  managerUserId: number;
  manager: GetPeopleGroupResponseManager | null;
  isActive: boolean;
}
