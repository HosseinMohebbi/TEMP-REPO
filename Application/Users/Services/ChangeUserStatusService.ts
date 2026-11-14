import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { IChangeUserStatusService } from "../Interfaces/IChangeUserStatusService";

export class ChangeUserStatusService implements IChangeUserStatusService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Activate = async (id: number) => {
    try {
      await this.repo.User.Activate(id);
      return {
        Success: true,
        Message: "کاربر فعال شد.",
      };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error ? error.message : "فعال‌سازی کاربر ناموفق بود.",
      };
    }
  };

  Deactivate = async (id: number) => {
    try {
      await this.repo.User.Deactivate(id);
      return {
        Success: true,
        Message: "کاربر غیرفعال شد.",
      };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error
            ? error.message
            : "غیرفعال‌سازی کاربر ناموفق بود.",
      };
    }
  };
}
