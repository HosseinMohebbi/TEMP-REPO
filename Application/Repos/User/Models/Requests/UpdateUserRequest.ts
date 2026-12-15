/** Mirrors Beresan.API.Models.Users.Request.UpdateUserRequest */
export interface UpdateUserRequest {
  name: string;
  lastName: string;
  phoneNumber: string;
  nationalId: string;
  email?: string | null;
  /** If 0, backend applies the public people group. */
  peopleGroupId: number;
}
