import type { Gender } from "@/Application/Domain/Enums/Gender";

export interface GetCartItemNeedyPeoplePersonResponse {
  cartItemNeedyPersonId: number;
  needyPersonId: number;
  firstName: string;
  lastName: string;
  nationalId: string;
  gender: Gender;
  phoneNumber: string;
}

export interface GetCartItemNeedyPeopleResponse {
  cartItemId: number;
  assignedCount: number;
  maxCount: number;
  needyPeople: GetCartItemNeedyPeoplePersonResponse[];
}
