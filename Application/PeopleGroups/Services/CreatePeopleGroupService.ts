import type { IHttpMethod } from "@/Application/interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { CreatePeopleGroupServiceInputDTO } from "../DTOs/Input/CreatePeopleGroupServiceInputDTO";
import type { CreatePeopleGroupServiceOutputDTO } from "../DTOs/Output/CreatePeopleGroupServiceOutputDTO";
import type { ICreatePeopleGroupService } from "../Interfaces/ICreatePeopleGroupService";

export class CreatePeopleGroupService implements ICreatePeopleGroupService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Create = async (
    input: CreatePeopleGroupServiceInputDTO,
  ): Promise<CreatePeopleGroupServiceOutputDTO> => {
    try {
      const response = await this.repo.PeopleGroup.Create({
        name: input.Name,
        providerReferrerId: input.ProviderReferrerId,
        managerUserId: input.ManagerUserId,
        provinceId: input.ProvinceId,
        cityId: input.CityId,
        address: input.Address,
      });

      return {
        Success: true,
        Message: "گروه با موفقیت ثبت شد.",
        GroupId: response.groupId,
      };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error ? error.message : "ثبت گروه ناموفق بود.",
        GroupId: null,
      };
    }
  };
}
