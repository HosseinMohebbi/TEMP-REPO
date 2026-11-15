import type { IHttpMethod } from "@/Application/interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { ChangePeopleGroupStatusServiceOutputDTO } from "../DTOs/Output/ChangePeopleGroupStatusServiceOutputDTO";
import type { IChangePeopleGroupStatusService } from "../Interfaces/IChangePeopleGroupStatusService";

export class ChangePeopleGroupStatusService
  implements IChangePeopleGroupStatusService
{
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Activate = async (
    id: number,
  ): Promise<ChangePeopleGroupStatusServiceOutputDTO> => {
    try {
      await this.repo.PeopleGroup.Active(id);
      return {
        Success: true,
        Message: "گروه فعال شد.",
      };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error
            ? error.message
            : "فعال‌سازی گروه ناموفق بود.",
      };
    }
  };

  Deactivate = async (
    id: number,
  ): Promise<ChangePeopleGroupStatusServiceOutputDTO> => {
    try {
      await this.repo.PeopleGroup.DeActive(id);
      return {
        Success: true,
        Message: "گروه غیرفعال شد.",
      };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error
            ? error.message
            : "غیرفعال‌سازی گروه ناموفق بود.",
      };
    }
  };
}
