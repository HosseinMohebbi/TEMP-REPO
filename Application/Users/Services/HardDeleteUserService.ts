import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";

export type HardDeleteUserServiceOutputDTO = {
  Success: boolean;
  Message: string;
};

export class HardDeleteUserService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  HardDelete = async (id: number): Promise<HardDeleteUserServiceOutputDTO> => {
    try {
      const response = await this.repo.User.HardDelete(id);

      if (response.status === false) {
        return {
          Success: false,
          Message: response.message?.trim() || "حذف کامل کاربر ناموفق بود.",
        };
      }

      return {
        Success: true,
        Message: response.message?.trim() || "کاربر با موفقیت حذف شد.",
      };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error
            ? error.message
            : "حذف کامل کاربر ناموفق بود.",
      };
    }
  };
}
