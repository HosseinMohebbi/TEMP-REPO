import type { Gender } from "@/Application/Domain/Enums/Gender";

export interface GetNeedyPeopleRequest {
  searchQuery?: string;
  cityId?: number;
  provinceId?: number;
  gender?: Gender;
  page?: number;
  pageSize?: number;
}
