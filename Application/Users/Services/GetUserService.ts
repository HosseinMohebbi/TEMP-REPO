import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetUserServiceOutputDTO } from "../DTOs/Output/GetUserServiceOutputDTO";
import type { IGetUserService } from "../Interfaces/IGetUserService";

const orEmpty = (value: string | null | undefined) => (value ?? "").trim();

export class GetUserService implements IGetUserService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetById = async (id: number): Promise<GetUserServiceOutputDTO> => {
    const response = await this.repo.User.GetById(id);

    return {
      UserName: orEmpty(response.userName),
      FirstName: orEmpty(response.firstName),
      LastName: orEmpty(response.lastName),
      PhoneNumber: orEmpty(response.phoneNumber),
      NationalId: orEmpty(response.nationalId),
      ProvinceId: response.provinceId ?? 0,
      ProvinceName: orEmpty(response.provinceName),
      CityId: response.cityId ?? 0,
      CityName: orEmpty(response.cityName),
      Address: orEmpty(response.address),
      PeopleGroupId: response.peopleGroupId ?? null,
      PeopleGroupName: response.peopleGroupName ?? null,
    };
  };
}
