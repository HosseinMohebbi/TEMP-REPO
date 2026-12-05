import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { getErrorMessage } from "@/Application/utils/getApiErrorMessage";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { HardDeleteUserServiceOutputDTO } from "../DTOs/Output/HardDeleteUserServiceOutputDTO";
import type { IHardDeleteUserService } from "../Interfaces/IHardDeleteUserService";

export class HardDeleteUserService implements IHardDeleteUserService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  HardDelete = async (
    id: number,
  ): Promise<HardDeleteUserServiceOutputDTO> => {
    try {
      const response = await this.repo.User.HardDelete(id);

      if (!response.status) {
        return {
          Success: false,
          Message: response.message?.trim() || "حذف کامل کاربر ناموفق بود.",
          TableName: response.tableName,
          ConstraintName: response.constraintName,
        };
      }

      return {
        Success: true,
        Message: response.message?.trim() || "کاربر با موفقیت حذف شد.",
        TableName: response.tableName,
        ConstraintName: response.constraintName,
      };
    } catch (error) {
      return {
        Success: false,
        Message: getErrorMessage(error, "حذف کامل کاربر ناموفق بود."),
        TableName: null,
        ConstraintName: null,
      };
    }
  };
}
