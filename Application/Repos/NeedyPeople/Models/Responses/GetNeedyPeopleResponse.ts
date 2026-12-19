import type { Gender } from "@/Application/Domain/Enums/Gender";

export interface GetNeedyPeopleResponseItem {
  id: number;
  firstName: string;
  lastName: string;
  nationalId: string;
  gender: Gender;
  phoneNumber: string;
  cityId: number;
  cityName: string;
  provinceId: number;
  provinceName: string;
}

export interface GetNeedyPeopleResponse {
  data: GetNeedyPeopleResponseItem[];
  page: number;
  totalPages: number;
  totalCount: number;
  pageSize: number;
}
