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
      const response = await this.repo.User.Update(input.Id, {
        name: input.Name,
        lastName: input.LastName,
        phoneNumber: input.PhoneNumber,
        nationalId: input.NationalId,
        email: input.Email?.trim() ? input.Email.trim() : null,
        provinceId: input.ProvinceId,
        cityId: input.CityId,
        address: input.Address,
        peopleGroupId:
          input.PeopleGroupId != null &&
          Number.isFinite(input.PeopleGroupId) &&
          input.PeopleGroupId > 0
            ? input.PeopleGroupId
            : 0,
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
