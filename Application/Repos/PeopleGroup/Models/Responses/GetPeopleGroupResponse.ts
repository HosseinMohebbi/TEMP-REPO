export interface GetPeopleGroupResponse {
  id: number;
  name: string;
  code: string | null;
  providerReferrerId: number;
  managerUserId: number;
  provinceId: number;
  cityId: number;
  address: string;
}
