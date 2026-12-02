export interface CreateUserServiceInputDTO {
  FirstName: string;
  LastName: string;
  NationalId: string;
  PhoneNumber: string;
  Email?: string;
  ProvinceId: number;
  CityId: number;
  Address: string;
  /** اختیاری؛ در صورت عدم ارسال، کاربر به هیچ گروه مردمی متصل نمی‌شود. */
  PeopleGroupId?: number | null;
}
