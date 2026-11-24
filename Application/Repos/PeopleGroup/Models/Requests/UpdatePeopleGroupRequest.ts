export interface UpdatePeopleGroupRequest {
  name: string;
  providerIds: number[];
  managerUserId: number;
  provinceId: number;
  cityId: number;
  address: string;
  isActive: boolean;
}
