import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { getErrorMessage } from "@/Application/utils/getApiErrorMessage";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { DeActivatePeopleGroupServiceOutputDTO } from "../DTOs/Output/DeActivatePeopleGroupServiceOutputDTO";
import type { IDeActivatePeopleGroupService } from "../Interfaces/IDeActivatePeopleGroupService";

export class DeActivatePeopleGroupService
  implements IDeActivatePeopleGroupService
{
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  DeActivate = async (
    id: number,
  ): Promise<DeActivatePeopleGroupServiceOutputDTO> => {
    try {
      const response = await this.repo.PeopleGroup.DeActive(id);

      return {
        Success: true,
        Message: "گروه غیرفعال شد.",
        GroupId: response.groupId,
        IsActive: response.isActive,
      };
    } catch (error) {
      return {
        Success: false,
        Message: getErrorMessage(error, "غیرفعال‌سازی گروه ناموفق بود."),
        GroupId: null,
        IsActive: null,
      };
    }
  };
}
