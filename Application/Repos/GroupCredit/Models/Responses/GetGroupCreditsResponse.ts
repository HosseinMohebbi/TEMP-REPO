export interface GroupCreditItemResponse {
  id: number;
  peopleGroupId: number;
  amount: number;
  startsAt: string;
  endsAt: string;
  isActive: boolean;
  createdAt: string;
}

export interface GetGroupCreditsResponse {
  items: GroupCreditItemResponse[];
}
