import type { IHttpMethod } from "@/Application/interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { UpdatePeopleGroupServiceInputDTO } from "../DTOs/Input/UpdatePeopleGroupServiceInputDTO";
import type { UpdatePeopleGroupServiceOutputDTO } from "../DTOs/Output/UpdatePeopleGroupServiceOutputDTO";
import type { IUpdatePeopleGroupService } from "../Interfaces/IUpdatePeopleGroupService";

export class UpdatePeopleGroupService implements IUpdatePeopleGroupService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Update = async (
    input: UpdatePeopleGroupServiceInputDTO,
  ): Promise<UpdatePeopleGroupServiceOutputDTO> => {
    try {
      await this.repo.PeopleGroup.Update(input.Id, {
        name: input.Name,
        providerReferrerId: input.ProviderReferrerId,
        managerUserId: input.ManagerUserId,
        provinceId: input.ProvinceId,
        cityId: input.CityId,
        address: input.Address,
        isActive: input.IsActive,
      });

      return {
        Success: true,
        Message: "اطلاعات گروه با موفقیت به‌روزرسانی شد.",
      };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error ? error.message : "ویرایش گروه ناموفق بود.",
      };
    }
  };
}
