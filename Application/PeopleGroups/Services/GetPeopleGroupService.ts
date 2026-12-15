import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetPeopleGroupServiceOutputDTO } from "../DTOs/Output/GetPeopleGroupServiceOutputDTO";
import type { IGetPeopleGroupService } from "../Interfaces/IGetPeopleGroupService";

export class GetPeopleGroupService implements IGetPeopleGroupService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetById = async (id: number): Promise<GetPeopleGroupServiceOutputDTO> => {
    const response = await this.repo.PeopleGroup.Get(id);

    return {
      Id: response.id,
      Name: response.name ?? "",
      Code: response.code ?? null,
      Providers: (response.providers ?? []).map((provider) => ({
        Id: provider.id,
        Name: provider.name ?? "",
      })),
      ManagerUserId: response.managerUserId,
      Manager: response.manager
        ? {
            Id: response.manager.id,
            NationalId: response.manager.nationalId ?? "",
            FirstName: response.manager.firstName ?? "",
            LastName: response.manager.lastName ?? "",
            PhoneNumber: response.manager.phoneNumber ?? "",
          }
        : null,
      ProvinceId: response.provinceId ?? 0,
      ProvinceName: response.provinceName ?? "",
      CityId: response.cityId ?? 0,
      CityName: response.cityName ?? "",
      IsActive: Boolean(response.isActive),
    };
  };
}
