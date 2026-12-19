import { Gender } from "@/Application/Domain/Enums/Gender";
import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { toEnglishDigits } from "@/Application/utils/toPersianDigits";
import { Repository } from "@/Infrastructure/Repositories/Repository";

export type CreateNeedyPersonServiceInputDTO = {
  FirstName: string;
  LastName: string;
  NationalId: string;
  Gender: Gender;
  PhoneNumber: string;
  CityId: number;
  ProvinceId: number;
};

export class CreateNeedyPersonService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Create = async (input: CreateNeedyPersonServiceInputDTO) => {
    const firstName = input.FirstName?.trim() ?? "";
    const lastName = input.LastName?.trim() ?? "";
    const nationalId = toEnglishDigits(input.NationalId?.trim() ?? "");
    const phoneNumber = toEnglishDigits(input.PhoneNumber?.trim() ?? "");
    const cityId = Number(input.CityId);
    const provinceId = Number(input.ProvinceId);
    const gender = Number(input.Gender);

    if (!firstName) {
      throw new Error("نام الزامی است.");
    }
    if (!lastName) {
      throw new Error("نام خانوادگی الزامی است.");
    }
    if (!nationalId) {
      throw new Error("کد ملی الزامی است.");
    }
    if (!/^\d{10}$/.test(nationalId)) {
      throw new Error("فرمت کد ملی نامعتبر است.");
    }
    if (!phoneNumber) {
      throw new Error("شماره تلفن الزامی است.");
    }
    if (!/^09\d{9}$/.test(phoneNumber)) {
      throw new Error("فرمت شماره موبایل نامعتبر است.");
    }
    if (gender !== Gender.MALE && gender !== Gender.FEMALE) {
      throw new Error("جنسیت نامعتبر است.");
    }
    if (!Number.isFinite(provinceId) || provinceId <= 0) {
      throw new Error("شناسه استان نامعتبر است.");
    }
    if (!Number.isFinite(cityId) || cityId <= 0) {
      throw new Error("شناسه شهر نامعتبر است.");
    }

    const response = await this.repo.NeedyPeople.Create({
      firstName,
      lastName,
      nationalId,
      gender: gender as Gender,
      phoneNumber,
      cityId,
      provinceId,
    });

    return { NeedyPersonId: response.needyPersonId };
  };
}
