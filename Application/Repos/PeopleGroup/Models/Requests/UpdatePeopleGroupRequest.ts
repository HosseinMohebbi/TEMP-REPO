export interface UpdatePeopleGroupRequest {
  name: string;
  providerIds: number[];
  managerUserId: number;
  isActive: boolean;
}
