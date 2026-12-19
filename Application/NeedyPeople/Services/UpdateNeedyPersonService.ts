import type { Gender } from "@/Application/Domain/Enums/Gender";
import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";

export type UpdateNeedyPersonServiceInputDTO = {
  NeedyPersonId: number;
  FirstName: string;
  LastName: string;
  NationalId: string;
  Gender: Gender;
  PhoneNumber: string;
  CityId: number;
  ProvinceId: number;
};

export class UpdateNeedyPersonService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Update = async (input: UpdateNeedyPersonServiceInputDTO) => {
    const needyPersonId = Number(input.NeedyPersonId);
    const firstName = input.FirstName?.trim() ?? "";
    const lastName = input.LastName?.trim() ?? "";
    const nationalId = input.NationalId?.trim() ?? "";
    const phoneNumber = input.PhoneNumber?.trim() ?? "";
    const cityId = Number(input.CityId);
    const provinceId = Number(input.ProvinceId);

    if (!Number.isFinite(needyPersonId) || needyPersonId <= 0) {
      throw new Error("شناسه فرد نیازمند نامعتبر است.");
    }
    if (!firstName) {
      throw new Error("نام الزامی است.");
    }
    if (!lastName) {
      throw new Error("نام خانوادگی الزامی است.");
    }
    if (!nationalId) {
      throw new Error("کد ملی الزامی است.");
    }
    if (!phoneNumber) {
      throw new Error("شماره تلفن الزامی است.");
    }
    if (!Number.isFinite(provinceId) || provinceId <= 0) {
      throw new Error("شناسه استان نامعتبر است.");
    }
    if (!Number.isFinite(cityId) || cityId <= 0) {
      throw new Error("شناسه شهر نامعتبر است.");
    }

    const response = await this.repo.NeedyPeople.Update({
      needyPersonId,
      firstName,
      lastName,
      nationalId,
      gender: input.Gender,
      phoneNumber,
      cityId,
      provinceId,
    });

    return { NeedyPersonId: response.needyPersonId };
  };
}
