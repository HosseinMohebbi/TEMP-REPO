export interface CreateUserRequest {
  userName: string;
  firstName: string;
  lastName: string;
  nationalId: string;
  phoneNumber: string;
  email?: string | null;
}
