import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { getErrorMessage } from "@/Application/utils/getApiErrorMessage";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { CreateUserServiceInputDTO } from "../DTOs/Input/CreateUserServiceInputDTO";
import type { CreateUserServiceOutputDTO } from "../DTOs/Output/CreateUserServiceOutputDTO";
import type { ICreateUserService } from "../Interfaces/ICreateUserService";

export class CreateUserService implements ICreateUserService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Create = async (
    input: CreateUserServiceInputDTO,
  ): Promise<CreateUserServiceOutputDTO> => {
    try {
      const firstName = input.FirstName?.trim() ?? "";
      const lastName = input.LastName?.trim() ?? "";
      const phoneNumber = input.PhoneNumber?.trim() ?? "";
      const nationalId = input.NationalId?.trim() ?? "";
      const userName = input.UserName?.trim() ?? "";

      if (!firstName) {
        throw new Error("نام الزامی است.");
      }
      if (firstName.length > 100) {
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

      const response = await this.repo.User.CreateUser({
        firstName,
        lastName,
        phoneNumber,
        nationalId,
        userName,
      });

      if (response?.id == null) {
        return {
          Success: false,
          Message: "ایجاد کاربر ناموفق بود.",
          Id: null,
          Password: null,
        };
      }

      return {
        Success: true,
        Message: "کاربر با موفقیت ایجاد شد.",
        Id: response.id,
        Password: response.password ?? null,
      };
    } catch (error) {
      return {
        Success: false,
        Message: getErrorMessage(error, "ایجاد کاربر ناموفق بود."),
        Id: null,
        Password: null,
      };
    }
  };
}
