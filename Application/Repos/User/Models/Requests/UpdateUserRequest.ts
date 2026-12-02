export interface UpdateUserRequest {
  name: string;
  lastName: string;
  phoneNumber: string;
  userName: string;
  nationalId: string;
  email?: string;
  provinceId: number;
  cityId: number;
  address: string;
  peopleGroupId?: number;
}
