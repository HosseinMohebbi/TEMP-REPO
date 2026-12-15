export interface CreatePeopleGroupRequest {
  name: string;
  providerIds: number[];
  managerUserId: number;
  code: string;
  provinceId: number;
  cityId: number;
}
