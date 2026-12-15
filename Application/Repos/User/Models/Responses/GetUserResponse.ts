export interface GetUserResponse {
  userName: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  nationalId: string;
  peopleGroupId?: number | null;
  peopleGroupName?: string | null;
}
