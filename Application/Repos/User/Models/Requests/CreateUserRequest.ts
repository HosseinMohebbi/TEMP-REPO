export interface CreateUserRequest {
  firstName: string;
  lastName: string;
  nationalId: string;
  phoneNumber: string;
  email?: string | null;
  /** If 0, the user is not assigned to a people group. */
  peopleGroupId: number;
}
