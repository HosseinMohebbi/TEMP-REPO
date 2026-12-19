import { Gender } from "@/Application/Domain/Enums/Gender";
import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { genderName } from "@/Application/utils/genderName";
import { toEnglishDigits } from "@/Application/utils/toPersianDigits";
import { Repository } from "@/Infrastructure/Repositories/Repository";

export type GetNeedyPeopleServiceInputDTO = {
  SearchQuery?: string;
  FirstName?: string;
  LastName?: string;
  NationalId?: string;
  Gender?: Gender | null;
  ProvinceId?: number | null;
  CityId?: number | null;
  Page?: number;
  PageSize?: number;
};

export type GetNeedyPeopleItemServiceOutputDTO = {
  NeedyPersonId: number;
  FirstName: string;
  LastName: string;
  FullName: string;
  NationalId: string;
  Gender: number;
  GenderName: string;
  PhoneNumber: string;
  CityId: number;
  CityName: string;
  ProvinceId: number;
  ProvinceName: string;
};

export type GetNeedyPeopleServiceOutputDTO = {
  Items: GetNeedyPeopleItemServiceOutputDTO[];
  Page: number;
  TotalPages: number;
  TotalCount: number;
  PageSize: number;
};

const buildSearchQuery = (input: GetNeedyPeopleServiceInputDTO): string => {
  const explicitQuery = input.SearchQuery?.trim() ?? "";
  if (explicitQuery) {
    return explicitQuery;
  }

  const nationalId = toEnglishDigits(input.NationalId?.trim() ?? "");
  if (nationalId) {
    return nationalId;
  }

  return [input.FirstName, input.LastName]
    .map((value) => value?.trim() ?? "")
    .filter(Boolean)
    .join(" ");
};

export class GetNeedyPeopleService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Get = async (
    input: GetNeedyPeopleServiceInputDTO = {},
  ): Promise<GetNeedyPeopleServiceOutputDTO> => {
    const page = input.Page && input.Page > 0 ? Math.floor(input.Page) : 1;
    const pageSize =
      input.PageSize && input.PageSize > 0 ? Math.floor(input.PageSize) : 10;
    const provinceId =
      input.ProvinceId != null && Number(input.ProvinceId) > 0
        ? Number(input.ProvinceId)
        : undefined;
    const cityId =
      input.CityId != null && Number(input.CityId) > 0
        ? Number(input.CityId)
        : undefined;
    const gender =
      input.Gender === Gender.MALE || input.Gender === Gender.FEMALE
        ? input.Gender
        : undefined;

    const response = await this.repo.NeedyPeople.Get({
      searchQuery: buildSearchQuery(input),
      cityId,
      provinceId,
      gender,
      page,
      pageSize,
    });

    return {
      Items: (response.data ?? [])
        .map((person) => {
          const firstName = person.firstName?.trim() ?? "";
          const lastName = person.lastName?.trim() ?? "";
          const genderValue = Number(person.gender);

          return {
            NeedyPersonId: Number(person.id),
            FirstName: firstName,
            LastName: lastName,
            FullName: `${firstName} ${lastName}`.trim(),
            NationalId: person.nationalId?.trim() ?? "",
            Gender: genderValue,
            GenderName: genderName(genderValue),
            PhoneNumber: person.phoneNumber?.trim() ?? "",
            CityId: Number(person.cityId) || 0,
            CityName: person.cityName?.trim() ?? "",
            ProvinceId: Number(person.provinceId) || 0,
            ProvinceName: person.provinceName?.trim() ?? "",
          };
        })
        .filter(
          (person) =>
            Number.isFinite(person.NeedyPersonId) && person.NeedyPersonId > 0,
        ),
      Page: Number(response.page) || page,
      TotalPages: Number(response.totalPages) || 0,
      TotalCount: Number(response.totalCount) || 0,
      PageSize: Number(response.pageSize) || pageSize,
    };
  };
}
