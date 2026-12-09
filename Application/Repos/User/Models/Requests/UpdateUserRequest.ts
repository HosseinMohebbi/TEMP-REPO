/** Mirrors Beresan.API.Models.Users.Request.UpdateUserRequest */
export interface UpdateUserRequest {
  name: string;
  lastName: string;
  phoneNumber: string;
  nationalId: string;
  email?: string | null;
  provinceId: number;
  cityId: number;
  address: string;
  /** If 0, backend applies the public people group. */
  peopleGroupId: number;
}
