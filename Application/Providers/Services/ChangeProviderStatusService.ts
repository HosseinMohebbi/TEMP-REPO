import type { IHttp } from "@/Application/Http/Interfaces/IHttp";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { IChangeProviderStatusService } from "../Interfaces/IChangeProviderStatusService";

export class ChangeProviderStatusService implements IChangeProviderStatusService {
  private readonly repo: IRepository;

  constructor(http: IHttp) {
    this.repo = new Repository(http);
  }

  Activate = async (id: number) => {
    try {
      await this.repo.Provider.Activate(id);
      return {
        Success: true,
        Message: "تأمین‌کننده فعال شد.",
      };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error
            ? error.message
            : "فعال‌سازی تأمین‌کننده ناموفق بود.",
      };
    }
  };

  Deactivate = async (id: number) => {
    try {
      await this.repo.Provider.Deactivate(id);
      return {
        Success: true,
        Message: "تأمین‌کننده غیرفعال شد.",
      };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error
            ? error.message
            : "غیرفعال‌سازی تأمین‌کننده ناموفق بود.",
      };
    }
  };
}
