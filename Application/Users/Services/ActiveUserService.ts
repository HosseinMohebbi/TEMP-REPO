import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { getErrorMessage } from "@/Application/utils/getApiErrorMessage";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { ActiveUserServiceOutputDTO } from "../DTOs/Output/ActiveUserServiceOutputDTO";
import type { IActiveUserService } from "../Interfaces/IActiveUserService";

export class ActiveUserService implements IActiveUserService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Active = async (id: number): Promise<ActiveUserServiceOutputDTO> => {
    try {
      const response = await this.repo.User.Activate(id);

      return {
        Success: true,
        Message: "کاربر فعال شد.",
        UserId: response.userId,
        IsActive: response.isActive,
      };
    } catch (error) {
      return {
        Success: false,
        Message: getErrorMessage(error, "فعال‌سازی کاربر ناموفق بود."),
        UserId: null,
        IsActive: null,
      };
    }
  };
}
