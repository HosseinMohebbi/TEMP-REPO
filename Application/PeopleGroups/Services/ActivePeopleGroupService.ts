import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { getErrorMessage } from "@/Application/utils/getApiErrorMessage";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { ActivePeopleGroupServiceOutputDTO } from "../DTOs/Output/ActivePeopleGroupServiceOutputDTO";
import type { IActivePeopleGroupService } from "../Interfaces/IActivePeopleGroupService";

export class ActivePeopleGroupService implements IActivePeopleGroupService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Active = async (id: number): Promise<ActivePeopleGroupServiceOutputDTO> => {
    try {
      const response = await this.repo.PeopleGroup.Active(id);

      return {
        Success: true,
        Message: "گروه فعال شد.",
        GroupId: response.groupId,
        IsActive: response.isActive,
      };
    } catch (error) {
      return {
        Success: false,
        Message: getErrorMessage(error, "فعال‌سازی گروه ناموفق بود."),
        GroupId: null,
        IsActive: null,
      };
    }
  };
}
