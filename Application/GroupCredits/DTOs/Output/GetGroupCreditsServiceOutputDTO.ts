export interface GetGroupCreditsItemServiceOutputDTO {
  Id: number;
  PeopleGroupId: number;
  Amount: number;
  StartsAt: string;
  EndsAt: string;
  IsActive: boolean;
  CreatedAt: string;
}

export interface GetGroupCreditsServiceOutputDTO {
  Items: GetGroupCreditsItemServiceOutputDTO[];
}
