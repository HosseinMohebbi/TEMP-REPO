import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { ChangePasswordServiceInputDTO } from "../DTOs/Input/ChangePasswordServiceInputDTO";
import type { ChangePasswordServiceOutputDTO } from "../DTOs/Output/ChangePasswordServiceOutputDTO";
import type { IChangePasswordService } from "../Interfaces/IChangePasswordService";

export class ChangePasswordService implements IChangePasswordService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  ChangePassword = async (
    input: ChangePasswordServiceInputDTO,
  ): Promise<ChangePasswordServiceOutputDTO> => {
    try {
      if (!Number.isFinite(input.UserId) || input.UserId <= 0) {
        return {
          Success: false,
          Message: "شناسه کاربر نامعتبر است.",
          UserId: null,
        };
      }

      const password = input.Password?.trim() ?? "";
      if (!password) {
        return {
          Success: false,
          Message: "رمز عبور الزامی است.",
          UserId: null,
        };
      }

      const response = await this.repo.Admin.ChangePassword(input.UserId, {
        password,
      });

      return {
        Success: true,
        Message: "رمز عبور با موفقیت تغییر کرد.",
        UserId: response.userId,
      };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error
            ? error.message
            : "تغییر رمز عبور ناموفق بود.",
        UserId: null,
      };
    }
  };
}
