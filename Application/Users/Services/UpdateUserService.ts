import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { UpdateUserServiceInputDTO } from "../DTOs/Input/UpdateUserServiceInputDTO";
import type { UpdateUserServiceOutputDTO } from "../DTOs/Output/UpdateUserServiceOutputDTO";
import type { IUpdateUserService } from "../Interfaces/IUpdateUserService";

export class UpdateUserService implements IUpdateUserService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Update = async (
    input: UpdateUserServiceInputDTO,
  ): Promise<UpdateUserServiceOutputDTO> => {
    try {
      const id = Number(input.Id);
      const name = input.Name?.trim() ?? "";
      const lastName = input.LastName?.trim() ?? "";
      const phoneNumber = input.PhoneNumber?.trim() ?? "";
      const nationalId = input.NationalId?.trim() ?? "";
      const userName = input.UserName?.trim() ?? "";

      if (!Number.isFinite(id) || id <= 0) {
        throw new Error("شناسه کاربر نامعتبر است.");
      }
      if (!name) {
        throw new Error("نام الزامی است.");
      }
      if (name.length > 100) {
        throw new Error("نام نمی‌تواند بیشتر از ۱۰۰ کاراکتر باشد.");
      }
      if (!lastName) {
        throw new Error("نام خانوادگی الزامی است.");
      }
      if (lastName.length > 100) {
        throw new Error("نام خانوادگی نمی‌تواند بیشتر از ۱۰۰ کاراکتر باشد.");
      }
      if (!/^09\d{9}$/.test(phoneNumber)) {
        throw new Error("شماره موبایل معتبر نیست.");
      }
      if (!/^\d{10}$/.test(nationalId)) {
        throw new Error("کد ملی باید ۱۰ رقم باشد.");
      }
      if (!userName) {
        throw new Error("نام کاربری الزامی است.");
      }
      if (userName.length > 100) {
        throw new Error("نام کاربری نمی‌تواند بیشتر از ۱۰۰ کاراکتر باشد.");
      }

      const response = await this.repo.User.Update(id, {
        name,
        lastName,
        phoneNumber,
        nationalId,
        userName,
      });

      return {
        Success: true,
        Message: "اطلاعات کاربر با موفقیت به‌روزرسانی شد.",
        UserId: response.userId,
      };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error ? error.message : "ویرایش کاربر ناموفق بود.",
        UserId: null,
      };
    }
  };
}
