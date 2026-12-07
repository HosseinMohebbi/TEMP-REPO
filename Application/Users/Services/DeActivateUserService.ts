import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { getErrorMessage } from "@/Application/utils/getApiErrorMessage";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { DeActivateUserServiceOutputDTO } from "../DTOs/Output/DeActivateUserServiceOutputDTO";
import type { IDeActivateUserService } from "../Interfaces/IDeActivateUserService";

export class DeActivateUserService implements IDeActivateUserService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  DeActivate = async (
    id: number,
  ): Promise<DeActivateUserServiceOutputDTO> => {
    try {
      const response = await this.repo.User.Deactivate(id);

      return {
        Success: true,
        Message: "کاربر غیرفعال شد.",
        UserId: response.userId,
        IsActive: response.isActive,
      };
    } catch (error) {
      return {
        Success: false,
        Message: getErrorMessage(error, "غیرفعال‌سازی کاربر ناموفق بود."),
        UserId: null,
        IsActive: null,
      };
    }
  };
}
