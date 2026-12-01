export interface GetUserResponse {
  userName: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  nationalId: string;
  provinceId: number;
  provinceName: string;
  cityId: number;
  cityName: string;
  address: string;
  peopleGroupId?: number | null;
  peopleGroupName?: string | null;
}
