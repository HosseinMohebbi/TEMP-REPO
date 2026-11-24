import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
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
      const response = await this.repo.User.CreateUser({
        firstName: input.FirstName,
        lastName: input.LastName,
        nationalId: input.NationalId,
        phoneNumber: input.PhoneNumber,
        email: input.Email,
        provinceId: input.ProvinceId,
        cityId: input.CityId,
        address: input.Address,
        peopleGroupId: input.PeopleGroupId,
      });

      return {
        Success: true,
        Message: "کاربر با موفقیت ایجاد شد.",
        Id: response.id,
        Password: response.password,
      };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error ? error.message : "ایجاد کاربر ناموفق بود.",
        Id: null,
        Password: null,
      };
    }
  };
}
