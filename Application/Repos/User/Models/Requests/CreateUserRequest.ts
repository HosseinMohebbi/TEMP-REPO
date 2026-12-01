export interface CreateUserRequest {
  firstName: string;
  lastName: string;
  nationalId: string;
  phoneNumber: string;
  email?: string | null;
  provinceId: number;
  cityId: number;
  address: string;
  peopleGroupId?: number | null;
}
