export interface CreatePeopleGroupRequest {
  name: string;
  providerIds: number[];
  managerUserId: number;
  provinceId: number;
  cityId: number;
  address: string;
}
