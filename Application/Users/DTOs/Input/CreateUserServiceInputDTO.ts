export interface CreateUserServiceInputDTO {
  FirstName: string;
  LastName: string;
  NationalId: string;
  PhoneNumber: string;
  Email?: string;
  /** اختیاری؛ صفر یعنی کاربر به گروه مردمی متصل نمی‌شود. */
  PeopleGroupId?: number | null;
}
