import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { ChangeGroupCreditStatusServiceOutputDTO } from "../DTOs/Output/ChangeGroupCreditStatusServiceOutputDTO";
import type { IChangeGroupCreditStatusService } from "../Interfaces/IChangeGroupCreditStatusService";

export class ChangeGroupCreditStatusService
  implements IChangeGroupCreditStatusService
{
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Activate = async (
    id: number,
  ): Promise<ChangeGroupCreditStatusServiceOutputDTO> => {
    try {
      await this.repo.GroupCredit.Active(id);
      return {
        Success: true,
        Message: "اعتبار فعال شد.",
      };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error
            ? error.message
            : "فعال‌سازی اعتبار ناموفق بود.",
      };
    }
  };

  Deactivate = async (
    id: number,
  ): Promise<ChangeGroupCreditStatusServiceOutputDTO> => {
    try {
      await this.repo.GroupCredit.DeActive(id);
      return {
        Success: true,
        Message: "اعتبار غیرفعال شد.",
      };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error
            ? error.message
            : "غیرفعال‌سازی اعتبار ناموفق بود.",
      };
    }
  };
}
