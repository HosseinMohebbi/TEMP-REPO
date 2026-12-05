import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { getErrorMessage } from "@/Application/utils/getApiErrorMessage";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { HardDeletePeopleGroupServiceOutputDTO } from "../DTOs/Output/HardDeletePeopleGroupServiceOutputDTO";
import type { IHardDeletePeopleGroupService } from "../Interfaces/IHardDeletePeopleGroupService";

export class HardDeletePeopleGroupService
  implements IHardDeletePeopleGroupService
{
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  HardDelete = async (
    id: number,
  ): Promise<HardDeletePeopleGroupServiceOutputDTO> => {
    try {
      const response = await this.repo.PeopleGroup.HardDelete(id);

      if (!response.status) {
        return {
          Success: false,
          Message: response.message?.trim() || "حذف کامل گروه ناموفق بود.",
          TableName: response.tableName,
          ConstraintName: response.constraintName,
        };
      }

      return {
        Success: true,
        Message: response.message?.trim() || "گروه با موفقیت حذف شد.",
        TableName: response.tableName,
        ConstraintName: response.constraintName,
      };
    } catch (error) {
      return {
        Success: false,
        Message: getErrorMessage(error, "حذف کامل گروه ناموفق بود."),
        TableName: null,
        ConstraintName: null,
      };
    }
  };
}
