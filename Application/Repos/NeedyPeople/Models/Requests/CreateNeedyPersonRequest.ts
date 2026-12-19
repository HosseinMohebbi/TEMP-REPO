import { Gender } from "@/Application/Domain/Enums/Gender";

export interface CreateNeedyPersonRequest {
  firstName: string;
  lastName: string;
  nationalId: string;
  gender: Gender;
  phoneNumber: string;
  cityId: number;
  provinceId: number;
}
